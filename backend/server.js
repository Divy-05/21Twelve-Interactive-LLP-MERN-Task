import express from "express";
import dotenv from "dotenv";
import cors from "cors";

// Import routes
import userRoutes from "./routes/user.Route.js";
import shopRoutes from "./routes/shop.Route.js";
import productRoutes from "./routes/product.Route.js";
import connectDB from "./config/db.js";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.use("/api/users", userRoutes);
app.use("/api/shops", shopRoutes);
app.use("/api/products", productRoutes);

// Root route
app.get("/", (req, res) => {
  res.send("API is running...");
});

const PORT = process.env.PORT || 5000;
 
connectDB()
    .then(() => {
      // console.log("✅ MongoDB Connected");
      app.listen(PORT, () =>
        console.log(`🚀 Server running on http://localhost:${PORT}`)
      );
    })
    .catch((err) => {
      console.error("❌ MongoDB connection error:", err.message);
      process.exit(1);
    });