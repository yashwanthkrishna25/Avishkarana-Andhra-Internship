require('dotenv').config();
const express = require('express');
const cors = require('cors');
const apiRoutes = require('./routes');

const app = express();
const PORT = process.env.PORT || 5000;

// Global Request Interception Middlewares
app.use(express.json());
app.use(cors());

// Mount Modular API Endpoint Sub-Trees
const prefix = process.env.API_PREFIX || '/api';
app.use(prefix, apiRoutes);

// Base Status Fallback Route Handlers
app.get('/', (req, res) => {
  res.status(200).json({ status: "healthy", message: "🎬 CineMatch core gateway running smoothly." });
});

// Centralized Catch-All Error Handling Middleware Matrix
app.use((err, req, res, next) => {
  console.error("❌ Global Core Exception Intercepted:", err.stack);
  res.status(err.statusCode || 500).json({
    success: false,
    error: err.message || "Internal server architectural failure."
  });
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`🚀 Advanced Full-Stack Core operational on http://localhost:${PORT}`);
});