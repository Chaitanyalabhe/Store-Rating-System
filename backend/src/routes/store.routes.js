import express from "express";
import { getAllStores } from "../controllers/store.controller.js";
import { searchStores } from "../controllers/store.controller.js";


const router = express.Router();
router.get("/", getAllStores);
router.get("/search", searchStores);
export default router;