import React, { useEffect } from "react";

const Cart = ({ cart, onRemove, total, onCheckout }) => {
  useEffect (() => {
    console.log("Cart updated:", cart);
  }, [cart]);
  if (!Array.isArray(cart)) {
    return <div className="cart">
      <h2>🛍️ Cart</h2>
      <p>Loading cart...</p>
    </div>;
  }
  return (
    <div className="cart">
      <h2>🛍️ Cart</h2>
  
        <>
          {cart?.map((item) => (
            <div key={item._id} className="cart-item">
              <span>{item.name}</span>
              <span>₹{item.price} x {item.qty}</span>
              <button onClick={() => onRemove(item._id)}>❌</button>
            </div>
          ))}
          <h3>Total: ₹{total}</h3>
          <button onClick={onCheckout} className="checkout-btn">
            Checkout
          </button>
        </>
      
    </div>
  );
};

export default Cart;
