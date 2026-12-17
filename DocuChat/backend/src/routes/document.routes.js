import { Router } from "express";
import upload from "../middleware/upload.js";
import { processDocument } from "../services/document.services.js";
import {
  storeDocumentChunks
} from "../services/ingestion.service.js";

const router = Router();

router.post("/process", upload.single("document"), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "Please upload a PDF"
      });
    }

    // Basic PDF signature validation
    if (req.file.buffer.subarray(0, 5).toString() !== "%PDF-") {
      return res.status(400).json({
        success: false,
        message: "Invalid PDF file"
      });
    }

    const result = await processDocument(
      req.file.buffer,
      req.file.originalname
    );
    const storageResult = await storeDocumentChunks(
  result.chunks,
  result.fileName
);

    return res.status(200).json({
  success: true,
  message: "Document processed and stored successfully",
  data: {
    ...result,
    storage: storageResult
  }
});
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message || "Document processing failed"
    });
  }
});

export default router;