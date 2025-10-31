import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import sequelize from "./config/db.config.js";
import authRoutes from "./routes/auth.routes.js";
import testRoutes from "./routes/test.routes.js";
import adminRoutes from "./routes/admin.routes.js";
import userRoutes from "./routes/user.routes.js";
import storeRoutes from "./routes/store.routes.js";
import ratingRoutes from "./routes/rating.routes.js";
import storeOwnerRoutes from "./routes/storeOwner.routes.js";



dotenv.config();
const app = express();

app.use(cors());
app.use(express.json());

// ✅ Connect Database
(async () => {
  try {
    await sequelize.sync({ alter: true });
    console.log("✅ Database connected successfully!");
  } catch (error) {
    console.error("❌ Database connection error:", error);
  }
})();

// ✅ Base Route
app.get("/", (req, res) => {
  res.send("Backend is working!");
});

// ✅ Auth Routes
app.use("/api/auth", authRoutes);

app.use("/api/test", testRoutes);

app.use("/api/admin", adminRoutes);

app.use("/api/user", userRoutes);

app.use("/api/stores", storeRoutes);

app.use("/api/ratings", ratingRoutes);

app.use("/api/store-owner", storeOwnerRoutes);

export default app;