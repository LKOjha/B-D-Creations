const express = require("express");
const router = express.Router();
const { getAllProducts, getProductById } = require("../controllers/productController");

// ✅ Add this
router.get("/", getAllProducts); // <-- This one is required for filtered fetching

router.get("/all", getAllProducts); // Optional: keep or remove later
router.get("/:id", getProductById);
