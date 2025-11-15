const express = require('express');
const router = express.Router();
const Listing = require('../models/Listing'); // Import Listing model
const auth = require('../middleware/auth'); // Import auth middleware

// --- (POST) /api/listings ---
// @desc Create a new listing
// @access Private (requires a valid token)
router.post('/', auth, async (req, res) => {
  try {
    const { title, description, price } = req.body;

    // The 'auth' middleware gives us req.user.id
    const newListing = new Listing({
      title,
      description,
      price,
      user: req.user.id, // Assign the logged-in user as the owner
    });

    const listing = await newListing.save();
    res.status(201).json(listing);

  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

// --- (GET) /api/listings ---
// @desc Get all listings
// @access Public
router.get('/', async (req, res) => {
  try {
    // Find all listings and sort them by date (newest first)
    const listings = await Listing.find().sort({ createdAt: -1 });
    res.json(listings);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

module.exports = router;    