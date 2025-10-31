import bcrypt from "bcryptjs";
import User from "../models/user.model.js";
import Store from "../models/store.model.js";
import Rating from "../models/rating.model.js";
import sequelize from "../config/db.config.js";

// 🔹 1. Update password
export const updateStoreOwnerPassword = async (req, res) => {
  try {
    const storeOwnerId = req.user.id;
    const { oldPassword, newPassword } = req.body;

    const owner = await User.findByPk(storeOwnerId);
    if (!owner) return res.status(404).json({ message: "Store owner not found" });

    const isMatch = await bcrypt.compare(oldPassword, owner.password);
    if (!isMatch) return res.status(400).json({ message: "Old password is incorrect" });

    const hashed = await bcrypt.hash(newPassword, 10);
    owner.password = hashed;
    await owner.save();

    res.json({ message: "Password updated successfully" });
  } catch (error) {
    console.error("Error updating store owner password:", error);
    res.status(500).json({ message: "Server error" });
  }
};

// 🔹 2. Dashboard
export const getStoreDashboard = async (req, res) => {
  try {
    const storeOwnerId = req.user.id;

    const store = await Store.findOne({ where: { ownerId: storeOwnerId } });
    if (!store) return res.status(404).json({ message: "Store not found for this owner" });

    const ratings = await Rating.findAll({
      where: { StoreId: store.id },
      include: [{ model: User, attributes: ["id", "name", "email"] }],
    });

    const avg = await Rating.findOne({
      where: { StoreId: store.id },
      attributes: [[sequelize.fn("AVG", sequelize.col("rating")), "avgRating"]],
      raw: true,
    });

    res.json({
      store: {
        id: store.id,
        name: store.name,
        address: store.address,
        overallRating: store.overallRating,
      },
      averageRating: avg?.avgRating ? Number(avg.avgRating).toFixed(2) : 0,
      users: ratings.map((r) => ({
        userId: r.User.id,
        name: r.User.name,
        email: r.User.email,
        rating: r.rating,
      })),
    });
  } catch (error) {
    console.error("Error fetching store dashboard:", error);
    res.status(500).json({ message: "Server error" });
  }
};