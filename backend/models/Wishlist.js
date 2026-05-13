const mongoose = require('mongoose');

const wishlistSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  products: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Product'
  }],
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
});

// Update the updatedAt field before saving
wishlistSchema.pre('save', function(next) {
  this.updatedAt = Date.now();
  next();
});

// Ensure unique products in wishlist
wishlistSchema.pre('save', function(next) {
  this.products = [...new Set(this.products.map(id => id.toString()))].map(id => mongoose.Types.ObjectId(id));
  next();
});

module.exports = mongoose.model('Wishlist', wishlistSchema);