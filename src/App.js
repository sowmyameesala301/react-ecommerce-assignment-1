
import { useState } from "react";
import Navbar from "./components/Navbar";
import ProductCard from "./components/ProductCard";
import products from "./data/products";
import "./App.css";

function App() {
  const [cartCount, setCartCount] = useState(0);

  const addToCart = (product) => {
    setCartCount((count) => count + 1);
  };

  return (
    <div>
      <Navbar cartCount={cartCount} />

      <h1>Welcome to MyStore</h1>
      <h2>Our Products</h2>

      <div className="product-container">
        {products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            addToCart={addToCart}
          />
        ))}
      </div>
    </div>
  );
}

export default App;
