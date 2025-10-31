import Store from "../models/store.model.js";

export const getAllStores = async (req, res) => {
  try {
    const stores = await Store.findAll({
      attributes: ["id", "name", "address", "overallRating"],
    });
    res.json(stores);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};

export const searchStores = async (req, res) => {
  try {
    const { query } = req.query;
    const stores = await Store.findAll({
      where: {
        [Op.or]: [
          { name: { [Op.like]: `%${query}%` } },
          { address: { [Op.like]: `%${query}%` } },
        ],
      },
    });
    res.json(stores);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
  };