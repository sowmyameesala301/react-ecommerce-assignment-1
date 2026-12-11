
import React, { useState } from "react";
import { useParams, Link } from "react-router-dom";
import products from "../data/products";

function ProductDetails({ addToCart }) {

  const { id } = useParams();

  const [quantity, setQuantity] = useState(1);

  const product = products.find(
    (item) => item.id === Number(id)
  );

  if (!product) {
    return (
      <div className="not-found">
        <h1>Product Not Found</h1>

        <p>
          The product you are looking for does not exist.
        </p>

        <Link to="/products">
          <button className="details-btn">
            Back to Products
          </button>
        </Link>
      </div>
    );
  }

  const handleAddToCart = () => {
    addToCart(product, quantity);
    alert("Product added to cart successfully!");
  };

  return (
    <div className="details-container">

      <div className="details-image-box">
        <img
          src={product.image}
          alt={product.name}
          className="details-image"
        />
      </div>

      <div className="details-info">

        <h1>{product.name}</h1>

        <h2>
          Price: ₹{product.price.toLocaleString("en-IN")}
        </h2>

        <h3>Category: {product.category}</h3>

        <h3>Description:</h3>

        <p>{product.description}</p>

        <h3>Quantity</h3>

        <div className="quantity-selector">

          <button
            onClick={() =>
              setQuantity((prev) => Math.max(1, prev - 1))
            }
          >
            -
          </button>

          <span>{quantity}</span>

          <button
            onClick={() =>
              setQuantity((prev) => prev + 1)
            }
          >
            +
          </button>

        </div>

        <h2>
          Total Price: ₹
          {(product.price * quantity).toLocaleString("en-IN")}
        </h2>

        <button
          className="add-btn"
          onClick={handleAddToCart}
        >
          Add to Cart
        </button>

        <br /><br />

        <Link to="/products">
          Back to Products
        </Link>

      </div>

    </div>
  );
}

export default ProductDetails;
