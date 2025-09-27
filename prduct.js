// App.js
import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route, Link, useParams, useNavigate } from "react-router-dom";

// Sample product data
const products = [
  {
    id: "1",
    name: "Smartphone",
    price: 499,
    image: "https://via.placeholder.com/150?text=Smartphone",
    description: "A high-quality smartphone with awesome features.",
  },
  {
    id: "2",
    name: "Headphones",
    price: 99,
    image: "https://via.placeholder.com/150?text=Headphones",
    description: "Noise-cancelling headphones for immersive sound.",
  },
  {
    id: "3",
    name: "Smartwatch",
    price: 199,
    image: "https://via.placeholder.com/150?text=Smartwatch",
    description: "Keep track of your fitness and notifications.",
  },
];

// Home Page Component
function Home({ addToCart }) {
  return (
    <div style={{ padding: 20 }}>
      <h1 style={{ textAlign: "center", fontFamily: "Arial, sans-serif" }}>Welcome to ShopEasy</h1>
      <div style={{ display: "flex", justifyContent: "center", gap: 20, flexWrap: "wrap" }}>
        {products.map((product) => (
          <div
            key={product.id}
            style={{
              border: "1px solid #ddd",
              borderRadius: 10,
              padding: 15,
              width: 200,
              textAlign: "center",
              boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
            }}
          >
            <Link to={`/product/${product.id}`}>
              <img src={product.image} alt={product.name} style={{ width: "100%", borderRadius: 10 }} />
              <h2 style={{ fontSize: 18 }}>{product.name}</h2>
            </Link>
            <p style={{ fontWeight: "bold", color: "#333" }}>${product.price}</p>
            <button
              style={{
                backgroundColor: "#007bff",
                color: "#fff",
                border: "none",
                padding: "8px 15px",
                borderRadius: 5,
                cursor: "pointer",
              }}
              onClick={() => addToCart(product)}
            >
              Add to Cart
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

// Product Details Component
function ProductDetails({ addToCart }) {
  const { productId } = useParams();
  const navigate = useNavigate();
  const product = products.find((p) => p.id === productId);

  if (!product) {
    return <p>Product not found.</p>;
  }

  return (
    <div style={{ padding: 20, maxWidth: 600, margin: "auto" }}>
      <button
        onClick={() => navigate("/")}
        style={{
          marginBottom: 20,
          backgroundColor: "#555",
          color: "#fff",
          border: "none",
          padding: "8px 15px",
          borderRadius: 5,
          cursor: "pointer",
        }}
      >
        &larr; Back to Home
      </button>
      <img
        src={product.image}
        alt={product.name}
        style={{ width: "100%", borderRadius: 10, marginBottom: 15 }}
      />
      <h1>{product.name}</h1>
      <p style={{ fontWeight: "bold", fontSize: 20 }}>${product.price}</p>
      <p>{product.description}</p>
      <button
        onClick={() => addToCart(product)}
        style={{
          backgroundColor: "#28a745",
          color: "#fff",
          border: "none",
          padding: "10px 20px",
          borderRadius: 5,
          cursor: "pointer",
          marginTop: 15,
        }}
      >
        Add to Cart
      </button>
    </div>
  );
}

// Cart component to show added items count
function Cart({ cartItems }) {
  return (
    <div style={{ position: "fixed", top: 20, right: 20, backgroundColor: "#ffc107", padding: 10, borderRadius: 5 }}>
      🛒 Cart: {cartItems.length} item{cartItems.length !== 1 ? "s" : ""}
    </div>
  );
}

export default function App() {
  const [cart, setCart] = useState([]);

  function addToCart(product) {
    setCart((prev) => [...prev, product]);
    alert(`${product.name} added to cart!`);
  }

  return (
    <Router>
      <Cart cartItems={cart} />
      <Routes>
        <Route path="/" element={<Home addToCart={addToCart} />} />
        <Route path="/product/:productId" element={<ProductDetails addToCart={addToCart} />} />
      </Routes>
    </Router>
  );
}
