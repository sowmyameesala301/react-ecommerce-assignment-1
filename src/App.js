
import React, { useState } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  Link
} from "react-router-dom";

import "./App.css";

import Navbar from "./components/Navbar";
import Products from "./pages/Products";
import ProductDetails from "./pages/ProductDetails";
import Login from "./pages/Login";
import Register from "./pages/Register";

function App() {
  const [cart, setCart] = useState([]);

  const addToCart = (product, quantity = 1) => {
    setCart((prev) => {
      const existing = prev.find(
        (item) => item.product.id === product.id
      );

      if (existing) {
        return prev.map((item) =>
          item.product.id === product.id
            ? {
                ...item,
                quantity: item.quantity + quantity
              }
            : item
        );
      }

      return [...prev, { product, quantity }];
    });
  };

  const cartCount = cart.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const grandTotal = cart.reduce(
    (total, item) =>
      total + item.product.price * item.quantity,
    0
  );

  const removeFromCart = (id) => {
    setCart((prev) =>
      prev.filter((item) => item.product.id !== id)
    );
  };

  const updateQuantity = (id, change) => {
    setCart((prev) =>
      prev.map((item) =>
        item.product.id === id
          ? {
              ...item,
              quantity: Math.max(1, item.quantity + change)
            }
          : item
      )
    );
  };

  return (
    <BrowserRouter>

      <Navbar cartCount={cartCount} />

      <Routes>

        <Route
          path="/"
          element={<Products addToCart={addToCart} />}
        />

        <Route
          path="/products"
          element={<Products addToCart={addToCart} />}
        />

        <Route
          path="/products/:id"
          element={
            <ProductDetails addToCart={addToCart} />
          }
        />

        <Route
          path="/login"
          element={<Login />}
        />

        <Route
          path="/register"
          element={<Register />}
        />

        <Route
          path="/cart"
          element={
            <div className="cart-container">

              <h1>Shopping Cart</h1>

              {cart.length === 0 ? (
                <>
                  <h2>Your Cart is Empty!</h2>
                  <Link to="/products">
                    Continue Shopping
                  </Link>
                </>
              ) : (
                <>
                  {cart.map((item) => (
                    <div
                      className="cart-item"
                      key={item.product.id}
                    >

                      <img
                        src={item.product.image}
                        alt={item.product.name}
                      />

                      <div className="cart-info">

                        <h2>{item.product.name}</h2>

                        <p>{item.product.description}</p>

                        <h3>
                          Price: ₹
                          {item.product.price.toLocaleString("en-IN")}
                        </h3>

                        <div className="quantity-selector">

                          <button
                            onClick={() =>
                              updateQuantity(item.product.id, -1)
                            }
                            disabled={item.quantity === 1}
                          >
                            -
                          </button>

                          <span>{item.quantity}</span>

                          <button
                            onClick={() =>
                              updateQuantity(item.product.id, 1)
                            }
                          >
                            +
                          </button>

                        </div>

                        <h3>
                          Subtotal: ₹
                          {(item.product.price * item.quantity).toLocaleString("en-IN")}
                        </h3>

                        <button
                          className="remove-btn"
                          onClick={() =>
                            removeFromCart(item.product.id)
                          }
                        >
                          Remove
                        </button>

                      </div>
                    </div>
                  ))}

                  <div className="cart-total">

                    <h2>
                      Grand Total: ₹
                      {grandTotal.toLocaleString("en-IN")}
                    </h2>

                    <Link to="/products">
                      Continue Shopping
                    </Link>

                  </div>
                </>
              )}

            </div>
          }
        />

        <Route
          path="*"
          element={
            <div className="not-found">
              <h1>Page Not Found</h1>
              <Link to="/">Go Home</Link>
            </div>
          }
        />

      </Routes>

    </BrowserRouter>
  );
}

export default App;
