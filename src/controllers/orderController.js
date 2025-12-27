const Order = require("../models/orderModel");
const Notification = require("../models/Notification");

/* =========================
   Create Order
========================= */
exports.createOrder = async (req, res) => {
  try {
    const { userId, items, total } = req.body;

    if (!userId || !items || !total) {
      return res.status(400).json({
        success: false,
        message: "All fields are required",
      });
    }

    /* 1️⃣ Save Order */
    const order = await Order.create({
      userId,
      items,
      total,
    });

    /* 2️⃣ Create Notification */
    await Notification.create({
      userId,
      type: "order",
      title: "Order Placed",
      message: `Your order #${order._id} has been placed successfully`,
    });

    res.status(201).json({
      success: true,
      message: "Order placed successfully",
      order,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message || "Order failed",
    });
  }
};

/* =========================
   Get User Orders
========================= */
exports.getUserOrders = async (req, res) => {
  try {
    const { userId } = req.params;

    const orders = await Order.find({ userId }).sort({
      createdAt: -1,
    });

    res.json({
      success: true,
      count: orders.length,
      orders,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
