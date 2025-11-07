import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";
import productRoutes from "./routes/productRoutes.js";
import cartRoutes from "./routes/cartRoutes.js";

dotenv.config();

const app = express();
app.use(
  cors({
    origin: "http://localhost:3000",  // allow your React app
    methods: ["GET", "POST", "DELETE", "PUT"],
    credentials: true,
  })
);

app.use(express.json());

// Routes
app.use("/api/products", productRoutes);
app.use("/api/cart", cartRoutes);

// Checkout Route
app.post("/api/checkout", async (req, res) => {
  const { cartItems } = req.body;
  if (!cartItems || cartItems.length === 0)
    return res.status(400).json({ message: "Cart is empty" });

  const total = cartItems.reduce((sum, item) => sum + item.price * item.qty, 0);
  const receipt = {
    total,
    timestamp: new Date().toISOString(),
  };

  res.status(200).json({ message: "Checkout successful", receipt });
});

// Connect MongoDB (optional – mock DB will still work without it)
mongoose
  .connect(process.env.MONGO_URI || "mongodb://localhost:27017/mockEcom", {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => console.log("✅ MongoDB connected"))
  .catch((err) => console.log("❌ MongoDB connection error:", err.message));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
