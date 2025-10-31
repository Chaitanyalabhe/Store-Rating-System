import { DataTypes } from "sequelize";
import sequelize from "../config/db.config.js";
import User from "./user.model.js";

const Store = sequelize.define("Store", {
  id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
  name: { type: DataTypes.STRING(60), allowNull: false },
  email: { type: DataTypes.STRING, allowNull: false },
  address: { type: DataTypes.STRING(400) },
  averageRating: { type: DataTypes.FLOAT, defaultValue: 0 },
});

Store.belongsTo(User, { as: "owner", foreignKey: "ownerId" });

export default Store;