const express = require('express');
const router = express.Router();
const upload = require('../config/cloudinary');
const auth = require('../middleware/auth');

// @route   POST /api/upload
// @desc    Upload an image
// @access  Private
router.post('/', auth, upload.single('image'), (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ msg: 'No file uploaded.' });
    }
    // 'req.file.path' will contain the secure URL from Cloudinary
    res.json({ imageUrl: req.file.path });
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

module.exports = router;