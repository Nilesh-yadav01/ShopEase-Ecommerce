const express = require("express");
const router = express.Router();
const Order = require("../models/Order");
const Product = require("../models/Product");

router.post("/", async (req, res) => {
  try {
    const { customerName, email, phone, address, items } = req.body;

    if (!customerName || !email || !phone || !address ||
        !Array.isArray(items) || items.length === 0) {
      return res.status(400).json({
        message: "Please provide all details"
      });
    }

    let totalAmount = 0;
    const orderItems = [];

    for (const item of items) {
      const product = await Product.findById(item.productId);

      if (!product || !Number.isInteger(item.quantity) ||
          item.quantity < 1 || product.stock < item.quantity) {
        return res.status(400).json({
          message: "Invalid product or insufficient stock"
        });
      }

      totalAmount += product.price * item.quantity;

      orderItems.push({
        productId: product._id.toString(),
        name: product.name,
        price: product.price,
        quantity: item.quantity
      });
    }

    for (const item of items) {
      await Product.findByIdAndUpdate(item.productId, {
        $inc: { stock: -item.quantity }
      });
    }

    const order = await Order.create({
      customerName,
      email,
      phone,
      address,
      items: orderItems,
      totalAmount
    });

    res.status(201).json({
      message: "Order placed successfully!",
      order
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get all orders
router.get("/", async (req, res) => {
  try {
    const orders = await Order.find().sort({ createdAt: -1 });
    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;