
const express = require("express");
const mongoose = require("mongoose");
const router = express.Router();

const Order = require("../models/Order");
const Product = require("../models/Product");

// Place new order
router.post("/", async (req, res) => {
  try {
    const { customerName, email, phone, address, items } = req.body;

    if (
      !customerName ||
      !email ||
      !phone ||
      !address ||
      !Array.isArray(items) ||
      items.length === 0
    ) {
      return res.status(400).json({
        message: "Please provide all details"
      });
    }

    let totalAmount = 0;
    const orderItems = [];
    const stockUpdates = [];

    for (const item of items) {
      let product = null;

      // First try MongoDB ObjectId
      if (item.productId && mongoose.Types.ObjectId.isValid(item.productId)) {
        product = await Product.findById(item.productId);
      }

      // If frontend has an old demo ID, search by product name
      if (!product && item.name) {
        product = await Product.findOne({ name: item.name });
      }

      if (
        !product ||
        !Number.isInteger(item.quantity) ||
        item.quantity < 1 ||
        product.stock < item.quantity
      ) {
        return res.status(400).json({
          message: `Invalid product or insufficient stock: ${item.name || "Unknown product"}`
        });
      }

      totalAmount += product.price * item.quantity;

      orderItems.push({
        productId: product._id.toString(),
        name: product.name,
        price: product.price,
        quantity: item.quantity
      });

      stockUpdates.push({
        product,
        quantity: item.quantity
      });
    }

    // Reduce product stock
    for (const item of stockUpdates) {
      await Product.findByIdAndUpdate(item.product._id, {
        $inc: { stock: -item.quantity }
      });
    }

    // Save order in MongoDB
    const order = await Order.create({
      customerName,
      email,
      phone,
      address,
      items: orderItems,
      totalAmount,
      status: "Confirmed"
    });

    res.status(201).json({
      message: "Order placed successfully!",
      order
    });

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
});

// Get all orders
router.get("/", async (req, res) => {
  try {
    const orders = await Order.find().sort({ createdAt: -1 });
    res.json(orders);
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
});

module.exports = router;
