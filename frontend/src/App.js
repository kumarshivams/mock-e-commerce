import React, { useEffect, useState } from "react";
import ProductList from "./components/ProductList";
import Cart from "./components/Cart";
import CheckoutModal from "./components/CheckoutModal";
import { getProducts, getCart, addToCart, removeFromCart, checkout } from "./api/api";
import "./App.css";

const App = () => {
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState([]);
  const [showCheckout, setShowCheckout] = useState(false);
  const [receipt, setReceipt] = useState(null);

  useEffect(() => {
    fetchProducts();
    fetchCart();
  }, []);

  const fetchProducts = async () => {
    const data = await getProducts();
    setProducts(data);
  };

  const fetchCart = async () => {
    const data = await getCart();
    console.log("Fetched cart:", data);
    setCart(data.cart || []);
  };

  const handleAddToCart = async (product) => {
    await addToCart(product._id, 1);
    fetchCart();
  };

  const handleRemoveFromCart = async (id) => {
    await removeFromCart(id);
    fetchCart();
  };

  const handleCheckout = async (formData) => {
    const data = await checkout(cart);
    setReceipt({
      ...data,
      customer: formData,
    });
    setShowCheckout(false);
    setCart([]);
  };

  const total = Array.isArray(cart)
  ? cart.reduce((acc, item) => acc + item.price * item.qty, 0)
  : 0;


  return (
    <div className="container">
      <h1>🛒 Mock E-Com Cart</h1>

      <div className="main-content">
        <ProductList products={products} onAddToCart={handleAddToCart} />
        <Cart cart={cart} onRemove={handleRemoveFromCart} total={total} onCheckout={() => setShowCheckout(true)} />
      </div>

      {showCheckout && <CheckoutModal onClose={() => setShowCheckout(false)} onSubmit={handleCheckout} />}
      {receipt && (
        <div className="receipt">
          <h2>Receipt</h2>
          <p>🧾 Total: ₹{receipt.total}</p>
          <p>🕒 Time: {new Date(receipt.timestamp).toLocaleString()}</p>
          <p>👤 Name: {receipt.customer.name}</p>
          <p>📧 Email: {receipt.customer.email}</p>
        </div>
      )}
    </div>
  );
};

export default App;
