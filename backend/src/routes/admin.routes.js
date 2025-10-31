import express from "express";
import { verifyToken } from "../middlewares/auth.middleware.js";
import { allowRoles } from "../middlewares/role.middleware.js";
import {
  getDashboardStats,
  addUser,
  listUsers,
  listStores,
  getUserDetails,
} from "../controllers/admin.controller.js";

const router = express.Router();

// all routes here are admin-protected
router.use(verifyToken, allowRoles("admin"));

router.get("/dashboard", getDashboardStats);
router.post("/add-user", addUser);
router.get("/users", listUsers);
router.get("/stores", listStores);
router.get("/user/:id", getUserDetails);

export default router;