
import { Router } from "express";

import {
  retrieveRelevantChunks
} from "../services/retrieval.service.js";

const router = Router();

router.post("/search", async (req, res) => {
  try {
    const { query } = req.body;

    if (!query || typeof query !== "string" || !query.trim()) {
      return res.status(400).json({
        success: false,
        message: "Please provide a valid search query"
      });
    }

    const result = await retrieveRelevantChunks(query);

    return res.status(200).json({
      success: true,
      message: "Relevant chunks retrieved successfully",
      data: result
    });

  } catch (error) {
    console.error("Retrieval error:", error);

    return res.status(500).json({
      success: false,
      message: error.message || "Retrieval failed"
    });
  }
});

export default router;
