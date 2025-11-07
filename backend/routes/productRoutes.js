import express from "express";
const router = express.Router();

// Dummy Products (you can replace with DB data later)
const products = [
  { _id: 1, name: "iPhone 15", price: 999, image: "https://via.placeholder.com/150" },
  { _id: 2, name: "MacBook Air M3", price: 1299, image: "https://via.placeholder.com/150" },
  { _id: 3, name: "Apple Watch", price: 499, image: "https://via.placeholder.com/150" },
  { _id: 4, name: "iPad Pro", price: 1099, image: "https://via.placeholder.com/150" },
  { _id: 5, name: "AirPods Pro", price: 249, image: "https://via.placeholder.com/150" },
];

// GET /api/products
router.get("/", (req, res) => {
  res.json(products);
});

export default router;
