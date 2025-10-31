import express from "express";
import { verifyToken } from "../middlewares/auth.middleware.js";
import { allowRoles } from "../middlewares/role.middleware.js";

const router = express.Router();

// accessible to all logged-in users
router.get("/user", verifyToken, (req, res) => {
  res.json({ message: `Welcome, ${req.user.role} user!` });
});

// only admin can access
router.get("/admin", verifyToken, allowRoles("admin"), (req, res) => {
  res.json({ message: "Admin dashboard" });
});

// only store owner can access
router.get("/owner", verifyToken, allowRoles("store_owner"), (req, res) => {
  res.json({ message: "Store owner panel" });
})

export default router;