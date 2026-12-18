
import express from "express";

import authenticate from "../middleware/auth.middleware.js";
import upload from "../middleware/upload.middleware.js";

import {
  uploadDocument
} from "../controllers/document.controller.js";

const router = express.Router();

router.post(
  "/upload",
  authenticate,
  upload.single("document"),
  uploadDocument
);

export default router;
