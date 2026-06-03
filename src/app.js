const express = require("express");
const helmet = require("helmet");
const cors = require("cors");

const productRoutes = require("./routes/productRoutes");

const app = express();

// Basic security headers
app.use(helmet());

// Enable CORS
app.use(cors());

// Enable JSON request bodies
app.use(express.json());

// Start page
app.get("/", (req, res) => {
  res.json({
    message: "Welcome to the Content Negotiation API"
  });
});

// Status endpoint
app.get("/api/v1/status", (req, res) => {
  res.status(200).json({
    status: "ok",
    message: "Content Negotiation API is running"
  });
});

// Product routes
app.use("/api/v1/products", productRoutes);

// 404 handler for unknown routes
app.use((req, res) => {
  res.status(404).json({
    error: "Not Found",
    message: "The requested endpoint does not exist"
  });
});

module.exports = app;