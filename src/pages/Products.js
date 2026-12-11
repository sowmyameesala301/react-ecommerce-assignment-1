
import React from "react";
import { Link } from "react-router-dom";
import products from "../data/products";

function Products({ addToCart }) {
  return (
    <div className="products-container">

      <h1>Our Products</h1>
      <p className="products-subtitle">
        Discover our latest collection
      </p>

      <div className="products-grid">

        {products.map((product) => (
          <div className="product-card" key={product.id}>

            <img
              src={product.image}
              alt={product.name}
            />

            <h3>{product.name}</h3>

            <p className="category">
              {product.category}
            </p>

            <h3 className="price">
              ₹{product.price.toLocaleString("en-IN")}
            </h3>

            <Link
              to={`/products/${product.id}`}
              className="view-btn"
            >
              View Details
            </Link>

            <button
              className="add-btn"
              onClick={() => addToCart(product, 1)}
            >
              Add to Cart
            </button>

          </div>
        ))}

      </div>
    </div>
  );
}

export default Products;
