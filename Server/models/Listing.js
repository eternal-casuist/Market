const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const listingSchema = new Schema({
  // Link to the user who created it
  user: {
    type: Schema.Types.ObjectId,
    ref: 'User', // This links to the 'User' model
    required: true,
  },
  title: {
    type: String,
    required: true,
    trim: true,
  },
  description: {
    type: String,
    required: true,
  },
  price: {
    type: Number,
    required: true,
    min: 0,
  },
  imageUrl: {
    type: String,
    default: ''
  }
}, {
  timestamps: true,
});

module.exports = mongoose.model('Listing', listingSchema);