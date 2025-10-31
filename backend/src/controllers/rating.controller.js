// backend/controllers/rating.controller.js
import sequelize from "../config/db.config.js";
import Rating from "../models/rating.model.js";
import Store from "../models/store.model.js";

export const submitRating = async (req, res) => {
  try {
    const userId = req.user.id; // comes from verifyToken middleware
    const { storeId, rating } = req.body;

    if (!storeId || !rating) {
      return res.status(400).json({ message: "Store ID and rating are required." });
    }

    // Check if user has already rated this store
    let existing = await Rating.findOne({ where: { userId, storeId } });

    if (existing) {
      existing.rating = rating;
      await existing.save();
      await updateStoreAverage(storeId);
      return res.json({ message: "✅ Rating updated successfully!" });
    }

    // New rating
    await Rating.create({ userId, storeId, rating });

    await updateStoreAverage(storeId);

    res.json({ message: "✅ Rating submitted successfully!" });
  } catch (error) {
    console.error("submitRating error:", error);
    res.status(500).json({ message: "Server error" });
  }
};

// helper function to recalculate the store’s average rating
const updateStoreAverage = async (storeId) => {
  const avgResult = await Rating.findAll({
    where: { storeId },
    attributes: [[sequelize.fn("AVG", sequelize.col("rating")), "avgRating"]],
  });

  const avg = Number(avgResult[0].dataValues.avgRating);
  const store = await Store.findByPk(storeId);
  if (store) {
    store.overallRating = avg;
    await store.save();
  }
};