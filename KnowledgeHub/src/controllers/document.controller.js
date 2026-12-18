
import fs from "fs/promises";
import Document from "../models/document.model.js";

export const uploadDocument = async (req, res) => {
  let file;

  try {
    file = req.file;

    if (!file) {
      return res.status(400).json({
        success: false,
        message: "Please upload a PDF"
      });
    }

    // Verify PDF file signature
    const handle = await fs.open(file.path, "r");

    let signature;

    try {
      const buffer = Buffer.alloc(5);
      await handle.read(buffer, 0, 5, 0);
      signature = buffer.toString("ascii");
    } finally {
      await handle.close();
    }

    if (signature !== "%PDF-") {
      await fs.unlink(file.path);

      return res.status(400).json({
        success: false,
        message: "Invalid PDF file"
      });
    }

    const document = await Document.create({
      ownerId: req.user.id,
      originalName: file.originalname,
      storedName: file.filename,
      storagePath: file.path,
      mimeType: file.mimetype,
      fileSize: file.size,
      status: "uploaded"
    });

    return res.status(201).json({
      success: true,
      message: "Document uploaded successfully",
      document
    });

  } catch (error) {
    if (file?.path) {
      await fs.unlink(file.path).catch(() => {});
    }

    console.error("Document upload error:", error);

    return res.status(500).json({
      success: false,
      message: "Document upload failed"
    });
  }
};
