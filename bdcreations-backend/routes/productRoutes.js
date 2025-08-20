const express = require("express");
const router = express.Router();
const { getAllProducts } = require("../controllers/productController");
const { getProductById } = require("../controllers/productController");
const Product = require("../models/Product"); // 👈 This is missing

router.get("/", getAllProducts);

router.get("/all", getAllProducts); // ✅ public route

// Get all featured products
router.get("/featured", async (req, res) => {
  try {
    const featuredProducts = await Product.find({ featured: true });
    res.json(featuredProducts);
  } catch (err) {
    console.error("Error fetching featured products:", err);
    res.status(500).json({ message: "Server error while fetching featured products" });
  }
});

router.get("/:id", getProductById); // ✅ this one is missing

module.exports = router;
