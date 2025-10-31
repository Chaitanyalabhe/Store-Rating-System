import express from "express";
import verifyToken from "../middlewares/verifyToken.js";
import { checkRole } from "../middlewares/role.middleware.js";
import { updateStoreOwnerPassword, getStoreDashboard } from "../controllers/storeOwner.controller.js";

const router = express.Router();

// 🔹 Update password
router.put("/update-password", verifyToken, checkRole(["store_owner"]), updateStoreOwnerPassword);

// 🔹 Dashboard
router.get("/dashboard", verifyToken, checkRole(["store_owner"]), getStoreDashboard);

export default router;