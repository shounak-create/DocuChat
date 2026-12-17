
import { Router } from "express";

import {
  retrieveRelevantChunks
} from "../services/retrieval.service.js";

import {
  generateAnswer
} from "../services/generation.service.js";

const router = Router();

router.post("/", async (req, res) => {
  try {
    const { query } = req.body;

    if (!query || typeof query !== "string" || !query.trim()) {
      return res.status(400).json({
        success: false,
        message: "Please provide a valid question"
      });
    }

    // Step 1: Retrieve relevant chunks
    const retrieval = await retrieveRelevantChunks(query);

    // Step 2: Generate an answer using retrieved context
    const answer = await generateAnswer(
      query,
      retrieval.results
    );

    return res.status(200).json({
      success: true,
      data: {
        question: query,
        answer,
        sources: retrieval.results.map((chunk) => ({
          content: chunk.content,
          source: chunk.metadata?.source,
          chunkIndex: chunk.metadata?.chunkIndex,
          distance: chunk.distance
        }))
      }
    });

  } catch (error) {
    console.error("Chat error:", error);

    return res.status(500).json({
      success: false,
      message: error.message || "Chat generation failed"
    });
  }
});

export default router;
