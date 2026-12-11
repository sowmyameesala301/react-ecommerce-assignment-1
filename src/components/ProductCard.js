
function ProductCard({ product, addToCart }) {
  return (
    <div className="product-card">

      <img src={product.image} alt={product.name} />

      <h3>{product.name}</h3>

      <p>{product.category}</p>

      <h3>₹{product.price.toLocaleString("en-IN")}</h3>

      <button onClick={() => addToCart(product)}>
        Add to Cart
      </button>

    </div>
  );
}

export default ProductCard;
