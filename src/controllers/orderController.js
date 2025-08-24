const { Order, OrderItem, Product } = require("../models");

exports.createOrder = async (req, res) => {
  try {
    const { userId, items } = req.body;

    let totalPrice = 0;
    for (const item of items) {
      totalPrice += item.price * item.quantity;
    }

    const order = await Order.create({ userId, totalPrice });

    for (const item of items) {
      await OrderItem.create({
        orderId: order.id,
        productId: item.productId,
        quantity: item.quantity,
        price: item.price,
      });
    }

    res.json(order);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getOrder = async (req, res) => {
  const order = await Order.findByPk(req.params.id, { include: [OrderItem] });
  res.json(order);
};

exports.getUserOrders = async (req, res) => {
  const orders = await Order.findAll({ where: { userId: req.params.userId }, include: [OrderItem] });
  res.json(orders);
};

exports.updateOrder = async (req, res) => {
  await Order.update(req.body, { where: { id: req.params.id } });
  res.json({ message: "Order updated" });
};
