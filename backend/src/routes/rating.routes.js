// backend/routes/rating.routes.js
import express from "express";
import { submitRating } from "../controllers/rating.controller.js";
import { verifyToken } from "../middlewares/auth.middleware.js";

const router = express.Router();

// POST /api/ratings  -> submit or update rating
router.post("/", verifyToken, submitRating);

export default router;