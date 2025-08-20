const express = require("express");
const router = express.Router();
const { addProduct } = require("../controllers/productController");
const { verifyToken, isAdmin } = require("../middleware/authMiddleware");
const { deleteProduct } = require("../controllers/productController");
const { updateProduct } = require("../controllers/productController");
const Product = require("../models/Product");
const Order = require("../models/Order"); // import your Order model
const User = require("../models/User"); // Import user model
const upload = require("../middleware/upload");


const {deleteOrder}  = require("../controllers/orderController");
// const upload = require("../middlewares/upload")

// Admin Add Product
router.post("/add-product", verifyToken, isAdmin, upload.single("image"), addProduct);
// Admin update Product
router.put("/update-product/:id", verifyToken,  updateProduct);
// Admin delete Product
router.delete("/delete-product/:id", verifyToken, deleteProduct);

router.delete("/orders/:id", verifyToken, isAdmin, deleteOrder);


// Protected route to get admin dashboard stats
// Updated /stats route
router.get("/stats", verifyToken, async (req, res) => {
  try {
    const productCount = await Product.countDocuments();
    const orderCount = await Order.countDocuments();
    const userCount = await User.countDocuments({ role: "user" }); // exclude admins

    res.json({
      productCount,
      orderCount,
      userCount,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to fetch stats" });
  }
});



router.get("/orders", verifyToken, async (req, res) => {
  try {
    const orders = await Order.find().populate("user", "name email"); // optional: populate user info
    res.json(orders);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to fetch orders" });
  }
});


router.put("/orders/:id/status", verifyToken, async (req, res) => {
  try {
    const { status } = req.body;
    const { id } = req.params;

    const updatedOrder = await Order.findByIdAndUpdate(
      id,
      { status },
      { new: true }
    );

    if (!updatedOrder) {
      return res.status(404).json({ message: "Order not found" });
    }

    res.json({ message: "Order status updated", order: updatedOrder });
  } catch (err) {
    console.error("Failed to update order status:", err);
    res.status(500).json({ message: "Server error" });
  }
});


// GET /api/admin/users
router.get("/users", verifyToken, async (req, res) => {
  try {
    const users = await User.find({}, "-password"); // Exclude password field
    res.json(users);
  } catch (err) {
    console.error("Error fetching users:", err);
    res.status(500).json({ message: "Server error" });
  }
});

// DELETE /api/admin/users/:id
router.delete("/users/:id", verifyToken, async (req, res) => {
  try {
    const userId = req.params.id;

    // Optional: prevent deleting own account or admin
    const user = await User.findById(userId);
    if (!user) return res.status(404).json({ message: "User not found" });

    if (user.role === "admin")
      return res.status(403).json({ message: "Can't delete admin user" });

    await User.findByIdAndDelete(userId);
    res.json({ message: "User deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
});




module.exports = router;
