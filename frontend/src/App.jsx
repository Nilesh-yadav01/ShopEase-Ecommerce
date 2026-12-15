import { useState } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  Link,
  NavLink,
  useNavigate,
  useParams
} from "react-router-dom";

import {
  ShoppingCart,
  Search,
  Trash2,
  Plus,
  Minus
} from "lucide-react";

import Home from "./pages/Home";
import Products from "./pages/Products";
import ProductDetails from "./pages/ProductDetails";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";
import OrderSuccess from "./pages/OrderSuccess";
import Login from "./pages/Login";
import Register from "./pages/Register";
import MyOrders from "./pages/MyOrders";
import About from "./pages/About";
import Contact from "./pages/Contact";
import AdminDashboard from "./pages/AdminDashboard";

import "./App.css";

export const productData = [
  {
    id: 1,
    name: "Wireless Headphones",
    price: 1499,
    category: "Electronics",
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600",
    description: "Premium wireless headphones with excellent sound quality."
  },
  {
    id: 2,
    name: "Smart Watch",
    price: 1999,
    category: "Electronics",
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600",
    description: "Modern smartwatch for everyday use."
  },
  {
    id: 3,
    name: "Running Shoes",
    price: 2499,
    category: "Fashion",
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600",
    description: "Comfortable running shoes."
  },
  {
    id: 4,
    name: "Backpack",
    price: 999,
    category: "Fashion",
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600",
    description: "Stylish everyday backpack."
  },
  {
    id: 5,
    name: "Digital Camera",
    price: 15999,
    category: "Electronics",
    image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=600",
    description: "Capture your favourite moments."
  },
  {
    id: 6,
    name: "Sunglasses",
    price: 799,
    category: "Accessories",
    image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=600",
    description: "Classic stylish sunglasses."
  }
];

export function Header({ count }) {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-primary">
      <div className="container">

        <Link className="navbar-brand fw-bold fs-3" to="/">
          ShopEase
        </Link>

        <button
          className="navbar-toggler"
          data-bs-toggle="collapse"
          data-bs-target="#navbar"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbar">

          <div className="navbar-nav ms-auto gap-2">
            <NavLink className="nav-link" to="/">Home</NavLink>
            <NavLink className="nav-link" to="/products">Products</NavLink>
            <NavLink className="nav-link" to="/about">About</NavLink>
            <NavLink className="nav-link" to="/contact">Contact</NavLink>
            <NavLink className="nav-link" to="/my-orders">My Orders</NavLink>
            <NavLink className="nav-link" to="/admin">Admin</NavLink>
            <NavLink className="btn btn-light" to="/cart">
              <ShoppingCart size={18} /> Cart ({count})
            </NavLink>
            <NavLink className="btn btn-warning" to="/login">
              Login
            </NavLink>
          </div>

        </div>
      </div>
    </nav>
  );
}

function Footer() {
  return (
    <footer className="footer text-center">
      <h3>ShopEase</h3>
      <p>Your Online Shopping Destination</p>
      <p>© 2026 ShopEase. All Rights Reserved.</p>
    </footer>
  );
}

function AppContent() {
  const [cart, setCart] = useState([]);
  const [orders, setOrders] = useState([]);

  const addToCart = (product) => {
    setCart(old => {
      const found = old.find(item => item.id === product.id);

      if (found) {
        return old.map(item =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [...old, { ...product, quantity: 1 }];
    });

    alert("Product added to cart!");
  };

  const changeQuantity = (id, amount) => {
    setCart(old =>
      old.map(item =>
        item.id === id
          ? { ...item, quantity: item.quantity + amount }
          : item
      ).filter(item => item.quantity > 0)
    );
  };

  const removeItem = (id) => {
    setCart(old => old.filter(item => item.id !== id));
  };

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  
const placeOrder = async (details) => {
  const orderData = {
    ...details,
    items: cart.map(item => ({
      productId: item._id || item.id,
      name: item.name,
      category: item.category,
      quantity: item.quantity
    }))
  };

  const response = await fetch("http://localhost:5000/api/orders", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(orderData)
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Order could not be placed");
  }

  const savedOrder = {
    ...data.order,
    id: data.order._id,
    total: data.order.totalAmount
  };

  setOrders(old => [savedOrder, ...old]);
  setCart([]);

  return savedOrder;
 };


  return (
    <>
      <Header count={cart.reduce((s, i) => s + i.quantity, 0)} />

      <Routes>
        <Route path="/" element={<Home addToCart={addToCart} />} />

        <Route
          path="/products"
          element={<Products addToCart={addToCart} />}
        />

        <Route
          path="/product/:id"
          element={<ProductDetails addToCart={addToCart} />}
        />

        <Route
          path="/cart"
          element={
            <Cart
              cart={cart}
              total={total}
              changeQuantity={changeQuantity}
              removeItem={removeItem}
            />
          }
        />

        <Route
          path="/checkout"
          element={
            <Checkout
              cart={cart}
              total={total}
              placeOrder={placeOrder}
            />
          }
        />

        <Route path="/order-success" element={<OrderSuccess />} />

        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        <Route path="/my-orders" element={<MyOrders orders={orders} />} />

        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />

        <Route
          path="/admin"
          element={
            <AdminDashboard
              orders={orders}
            />
          }
        />
      </Routes>

      <Footer />
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}