
const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const userSchema = new Schema({
  email: {
    type: String,
    required: true,
    unique: true, // No two users can have the same email
    lowercase: true,
    trim: true,
  },
  password: {
    type: String,
    required: true,
  },
  // We add this later when building the full app
  // name: { type: String },
  // mobile: { type: String },
  // hostelRoom: { type: String },
}, {
  // Adds 'createdAt' and 'updatedAt' timestamps
  timestamps: true,
});

module.exports = mongoose.model('User', userSchema);