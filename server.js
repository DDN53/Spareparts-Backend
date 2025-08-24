const express = require("express");
const cors = require("cors");
const sequelize = require("./config/db");
const { User, Product, Order, OrderItem } = require("./src/models/index");

const app = express();
app.use(cors());
app.use(express.json());

app.use("/auth", require("./src/routes/authRoutes"));
app.use("/products", require("./src/routes/productRoutes"));
app.use("/orders", require("./src/routes/orderRoutes"));

sequelize.authenticate()
  .then(() => console.log("✅ DB connected"))
  .catch(err => console.error("❌ DB error:", err));

app.listen(5000, () => console.log("Backend running on http://localhost:5000"));
