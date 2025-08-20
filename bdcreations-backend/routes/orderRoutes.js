const express = require("express");
const router = express.Router();
const { placeOrder, getAllOrders } = require("../controllers/orderController");
const { verifyToken } = require("../middleware/authMiddleware"); // ✅ Destructure correctly

router.post("/", verifyToken, placeOrder);
router.get("/all", verifyToken, getAllOrders);

module.exports = router;
