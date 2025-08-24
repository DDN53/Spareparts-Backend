const { DataTypes } = require("sequelize");
const sequelize = require("../../config/db");

const Order = sequelize.define("Order", {
  totalPrice: { type: DataTypes.DECIMAL(10,2), allowNull: false },
  status: { type: DataTypes.ENUM("pending", "paid", "shipped"), defaultValue: "pending" }
}, );

module.exports = Order;
