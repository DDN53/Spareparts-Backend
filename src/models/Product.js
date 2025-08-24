const { DataTypes } = require("sequelize");
const sequelize = require("../../config/db");

const Product = sequelize.define("Product", {
  name: { type: DataTypes.STRING, allowNull: false },
  category: { type: DataTypes.STRING },
  price: { type: DataTypes.DECIMAL(10,2), allowNull: false },
  stock: { type: DataTypes.INTEGER, defaultValue: 0 },
  imageUrl: { type: DataTypes.STRING },
  description: { type: DataTypes.TEXT }
}, {
    freezeTableName: true,
    
});

module.exports = Product;
