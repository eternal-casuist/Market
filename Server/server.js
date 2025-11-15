// Import required packages
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config(); // Loads environment variables from .env file

// Import routes
const authRoutes = require('./routes/auth');
const listingRoutes = require('./routes/listings');
const uploadRoutes = require('./routes/upload');

// Initialize Express app
const app = express();
const PORT = process.env.PORT || 5000;

// --- Middleware ---
app.use(cors()); // Allows your React app to make requests to this server
app.use(express.json()); // Parses incoming JSON requests

// --- Database Connection ---
// I've removed the deprecated options (useNewUrlParser, useUnifiedTopology)
mongoose.connect(process.env.MONGO_URI)
.then(() => console.log('MongoDB connected successfully.'))
.catch(err => console.error('MongoDB connection error:', err));

// --- API Routes ---
// This tells Express to use the 'authRoutes' for any URL starting with /api/auth
app.use('/api/auth', authRoutes);
// This tells Express to use the 'listingRoutes' for any URL starting with /api/listings
app.use('/api/listings', listingRoutes);
app.use('/api/upload', uploadRoutes);

// Simple test route
app.get('/api/test', (req, res) => {
  res.json({ message: 'Hello from the server! 👋' });
});

// --- Start the Server ---
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});