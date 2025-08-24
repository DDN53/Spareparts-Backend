const express = require("express");
const router = express.Router();
const { createOrder, getOrder, getUserOrders, updateOrder } = require("../controllers/orderController");
const auth = require("../middleware/authMiddleware");

router.post("/order/create", auth(["customer", "admin"]), createOrder);
router.get("/order/:id", auth(["customer", "admin"]), getOrder);
router.get("/order/user/:userId", auth(["customer", "admin"]), getUserOrders);
router.put("/order/:id", auth(["admin" ]), updateOrder);

module.exports = router;
