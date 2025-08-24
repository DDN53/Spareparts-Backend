const { Product } = require("../models");

exports.getAll = async (req, res) => {
  const products = await Product.findAll();
  res.json(products);
};

exports.getOne = async (req, res) => {
    const id = parseInt(req.params.id);
    if (isNaN(id)) return res.status(400).json({ error: "Invalid product ID" });
  
    const product = await Product.findByPk(id);
    if (!product) return res.status(404).json({ error: "Product not found" });
  
    res.json(product);
  };
  

exports.create = async (req, res) => {
  const product = await Product.create(req.body);
  res.json(product);
};

exports.update = async (req, res) => {
  await Product.update(req.body, { where: { id: req.params.id } });
  res.json({ message: "Product updated" });
};

exports.remove = async (req, res) => {
  await Product.destroy({ where: { id: req.params.id } });
  res.json({ message: "Product deleted" });
};
