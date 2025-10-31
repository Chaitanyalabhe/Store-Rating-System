import bcrypt from "bcryptjs";
import User from "../models/user.model.js";
import Store from "../models/store.model.js";
import Rating from "../models/rating.model.js";
import { Op } from "sequelize";

// ✅ 1. Dashboard Summary
export const getDashboardStats = async (req, res) => {
  try {
    const totalUsers = await User.count();
    const totalStores = await Store.count();
    const totalRatings = await Rating.count();

    res.json({
      totalUsers,
      totalStores,
      totalRatings,
    });
  } catch (err) {
    res.status(500).json({ message: "Error fetching dashboard data", error: err.message });
  }
};

// ✅ 2. Add New User
export const addUser = async (req, res) => {
  try {
    const { name, email, password, address, role } = req.body;

    if (!name || !email || !password || !address) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const existing = await User.findOne({ where: { email } });
    if (existing) return res.status(400).json({ message: "User already exists" });

    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = await User.create({
      name,
      email,
      password: hashedPassword,
      address,
      role: role || "user",
    });

    res.status(201).json({ message: "User added successfully", user: newUser });
  } catch (err) {
    res.status(500).json({ message: "Error adding user", error: err.message });
  }
};

// ✅ 3. List Users (with filters)
export const listUsers = async (req, res) => {
  try {
    const { name, email, address, role } = req.query;

    const where = {};
    if (name) where.name = { [Op.iLike]: `%${name}%` };
    if (email) where.email = { [Op.iLike]: `%${email}%` };
    if (address) where.address = { [Op.iLike]: `%${address}%` };
    if (role) where.role = role;

    const users = await User.findAll({
      where,
      attributes: ["id", "name", "email", "address", "role"],
    });

    res.json(users);
  } catch (err) {
    res.status(500).json({ message: "Error fetching users", error: err.message });
  }
};

// ✅ 4. List Stores (with ratings)
export const listStores = async (req, res) => {
  try {
    const stores = await Store.findAll({
      attributes: ["id", "name", "email", "address"],
      include: [
        {
          model: Rating,
          attributes: ["rating"],
        },
      ],
    });

    // calculate average rating
    const storesWithRatings = stores.map((store) => {
      const ratings = store.Ratings.map((r) => r.rating);
      const avgRating = ratings.length
        ? (ratings.reduce((a, b) => a + b, 0) / ratings.length).toFixed(1)
        : "N/A";

      return { ...store.dataValues, avgRating };
    });

    res.json(storesWithRatings);
  } catch (err) {
    res.status(500).json({ message: "Error fetching stores", error: err.message });
  }
};

// ✅ 5. View single user details
export const getUserDetails = async (req, res) => {
  try {
    const { id } = req.params;
    const user = await User.findByPk(id, {
      attributes: ["id", "name", "email", "address", "role"],
    });

    if (!user) return res.status(404).json({ message: "User not found" });

    if (user.role === "store_owner") {
      const store = await Store.findOne({ where: { ownerId: user.id } });
      const ratings = await Rating.findAll({ where: { storeId: store?.id } });

      const avgRating = ratings.length
        ? (ratings.reduce((a, b) => a + b.rating, 0) / ratings.length).toFixed(1)
        : "N/A";

      return res.json({ ...user.dataValues, avgRating });
    }

    res.json(user);
  } catch (err) {
    res.status(500).json({ message: "Error fetching user details", error: err.message });
  }
};