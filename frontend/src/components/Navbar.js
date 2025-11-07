import React from "react";

const Navbar = ({ cartCount }) => {
  return (
    <nav className="navbar">
      <h2>🛒 Mock E-Com Cart</h2>
      <div className="cart-info">Cart Items: {cartCount}</div>
    </nav>
  );
};

export default Navbar;
