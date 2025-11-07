import axios from "axios";

const API_URL = "/api";

export const getProducts = async () => {
  const res = await axios.get(`${API_URL}/products`);
  return res.data;
};

export const getCart = async () => {
  const res = await axios.get(`${API_URL}/cart`);
  return res.data;
};

export const addToCart = async (productId, qty) => {
  const res = await axios.post(`${API_URL}/cart`, { productId, qty });
  return res.data;
};

export const removeFromCart = async (id) => {
  const res = await axios.delete(`${API_URL}/cart/${id}`);
  return res.data;
};

export const checkout = async (cartItems) => {
  const res = await axios.post(`${API_URL}/checkout`, { cartItems });
  return res.data;
};

