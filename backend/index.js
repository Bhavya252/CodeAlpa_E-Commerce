require("dotenv").config();
const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");

// Import Routes
const productRoutes = require("./routes/productRoutes");
const authRoutes = require("./routes/authRoutes");
const cartRoutes = require("./routes/cartRotes");

const app = express();

// Middleware
app.use(express.json());
app.use(cors());

// Routes
app.use("/api/products", productRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/cart", cartRoutes);

// DB + Server
const PORT = process.env.PORT || 8080;

// MONGO URL
const MONGO_URL = process.env.MONGO_URL ||
  "mongodb+srv://bhavyarajani21:<bhavya123>@bhavya.hxgx4n3.mongodb.net/?appName=Bhavya";

// CONNECT MONGODB
mongoose.connect(MONGO_URL)
  .then(() => {
    console.log("MongoDB Connected");
    app.listen(PORT, () => {
      console.log(`Server running at http://localhost:${PORT}`);
    });
  })
  .catch((err) => console.log("DB Error: ", err.message));

