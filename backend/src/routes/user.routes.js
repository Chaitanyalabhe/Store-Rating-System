import express from "express";
import { updatePassword } from "../controllers/user.controller.js";
import verifyToken from "../middlewares/verifyToken.js";

const router = express.Router();

router.put("/update-password", verifyToken, updatePassword);

export default router;