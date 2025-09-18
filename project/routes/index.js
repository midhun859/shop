var express = require('express');
var router = express.Router();
const Product = require("../models/Product");

/* GET home page. */
router.get("/add", (req, res) => {
  res.render("form");
});

// Handle form submission
router.post("/add", async (req, res) => {
  const { name, quantity, price } = req.body;
  await Product.create({ name, quantity, price });
  res.redirect("/list");
});

// Show all products
router.get("/list", async (req, res) => {
  const products = await Product.find();
  const total = products.length;
  res.render("list", { products, total });
});

module.exports = router;

