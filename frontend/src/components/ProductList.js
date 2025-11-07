import React from "react";

const ProductList = ({ products, onAddToCart }) => {
  return (
    <div className="product-grid">
      {products.map((p) => (
        <div key={p._id} className="product-card">
          <img src={p.image || "https://via.placeholder.com/150"} alt={p.name} />
          <h3>{p.name}</h3>
          <p>₹{p.price}</p>
          <button onClick={() => onAddToCart(p)}>Add to Cart</button>
        </div>
      ))}
    </div>
  );
};

export default ProductList;
