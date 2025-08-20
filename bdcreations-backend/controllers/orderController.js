const Order = require("../models/Order");


exports.placeOrder = async (req, res) => {
  try {
    const { cartItems, totalAmount, address } = req.body;

    if (!cartItems || cartItems.length === 0) {
      return res.status(400).json({ message: "No items in cart." });
    }

    const order = new Order({
      user: req.user.userId, // 👈 from JWT
      products: cartItems.map(item => ({
        name: item.name,
        price: item.price,
        image: item.image,
        quantity: 1, // or item.quantity if you support it
      })),
      address,
      total: totalAmount,
    });

    await order.save();
    res.status(201).json({ message: "Order placed successfully." });
  } catch (err) {
    console.error("Order placement failed:", err);
    res.status(500).json({ message: "Failed to place order." });
  }
};

exports.getAllOrders = async (req, res) => {
  try {
    const orders = await Order.find().populate("user", "name email");
    res.status(200).json(orders);
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch orders." });
  }
};
exports.deleteOrder = async (req, res) => {
  try {
    const orderId = req.params.id;
    await Order.findByIdAndDelete(orderId);
    res.status(200).json({ message: "Order deleted successfully." });
  } catch (err) {
    res.status(500).json({ message: "Failed to delete order." });
  }
};
