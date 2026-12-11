
import React from "react";
import { Link } from "react-router-dom";

function ProductCard({ product, addToCart }) {
  return (
    <div className="product-card">

      <img
        src={product.image}
        alt={product.name}
        className="product-image"
      />

      <h2>{product.name}</h2>

      <h3 className="price">
        ₹{product.price.toLocaleString("en-IN")}
      </h3>

      <p>{product.category}</p>

      <div className="card-buttons">

        <Link to={`/products/${product.id}`}>
          <button className="details-btn">
            View Product
          </button>
        </Link>

        <button
          className="add-btn"
          onClick={() => addToCart(product, 1)}
        >
          Add to Cart
        </button>

      </div>

    </div>
  );
}

export default ProductCard;
