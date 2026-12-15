const express = require("express");
const router = express.Router();
const Product = require("../models/Product");

const sampleProducts = [
  {
    name: "Wireless Headphones",
    price: 1499,
    category: "Electronics",
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600",
    description: "Premium wireless headphones",
    stock: 10
  },
  {
    name: "Smart Watch",
    price: 1999,
    category: "Electronics",
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600",
    description: "Modern smart watch",
    stock: 10
  },
  {
    name: "Running Shoes",
    price: 2499,
    category: "Fashion",
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600",
    description: "Comfortable running shoes",
    stock: 10
  },
  {
    name: "Backpack",
    price: 999,
    category: "Fashion",
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600",
    description: "Stylish everyday backpack",
    stock: 10
  },
  {
    name: "Camera",
    price: 15999,
    category: "Electronics",
    image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=600",
    description: "Digital photography camera",
    stock: 10
  },
  {
    name: "Sunglasses",
    price: 799,
    category: "Accessories",
    image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=600",
    description: "Classic sunglasses",
    stock: 10
  }
];

// Get all products
router.get("/", async (req, res) => {
  try {
    let products = await Product.find();

    // Add sample products if database is empty
    if (products.length === 0) {
      await Product.insertMany(sampleProducts);
      products = await Product.find();
    }

    res.json(products);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Save multiple products to MongoDB
router.post("/bulk", async (req, res) => {
  try {
    const { products } = req.body;

    if (!Array.isArray(products) || products.length === 0) {
      return res.status(400).json({
        message: "Please provide a valid products array"
      });
    }

    const operations = products.map((product) => ({
      updateOne: {
        filter: {
          name: product.name,
          category: product.category
        },
        update: {
          $setOnInsert: {
            name: product.name,
            price: product.price,
            category: product.category,
            image: product.image,
            description: product.description,
            stock: product.stock ?? 10
          }
        },
        upsert: true
      }
    }));

    const result = await Product.bulkWrite(operations);

    res.status(200).json({
      message: "Products saved successfully",
      inserted: result.upsertedCount,
      alreadyExisting: result.matchedCount
    });

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
});

// Add product
router.post("/", async (req, res) => {
  try {
    const product = await Product.create(req.body);
    res.status(201).json(product);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Get single product
router.get("/:id", async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);

    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    res.json(product);
  } catch (error) {
    res.status(400).json({ message: "Invalid product ID" });
  }
});

module.exports = router;