import express from "express";

import {
  register,
  login,
  logout,
  refreshAccessToken,
  getCurrentUser
} from "../controllers/auth.controller.js";

import authenticate from "../middlewares/auth.middleware.js";

const router = express.Router();

router.post("/register", register);
router.post("/login", login);
router.post("/refresh", refreshAccessToken);
router.post("/logout", logout);

router.get("/me", authenticate, getCurrentUser);

export default router;