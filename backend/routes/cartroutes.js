import express from "express";
const router = express.Router();

let cart = [];

// GET /api/cart → Get all cart items + total
router.get("/", (req, res) => {
  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  res.json({ cart, total });
});

// POST /api/cart → Add product to cart
router.post("/", (req, res) => {
  const { productId, name, price, qty } = req.body;
  if (!productId) return res.status(400).json({ message: "Product ID required" });

  const existing = cart.find((item) => item.productId === productId);
  if (existing) {
    existing.qty += qty || 1;
  } else {
    cart.push({ productId, name, price, qty: qty || 1 });
  }

  res.json(cart);
});

// DELETE /api/cart/:id → Remove item from cart
router.delete("/:id", (req, res) => {
  const { id } = req.params;
  cart = cart.filter((item) => item.productId != id);
  res.json(cart);
});

export default router;
