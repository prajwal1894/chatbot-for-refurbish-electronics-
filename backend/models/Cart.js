const mongoose = require('mongoose');

const cartSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  items: [{
    product: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Product',
      required: true
    },
    quantity: {
      type: Number,
      required: true,
      min: 1,
      default: 1
    }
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
cartSchema.pre('save', function(next) {
  this.updatedAt = Date.now();
  next();
});

// Ensure unique products in cart
cartSchema.pre('save', function(next) {
  const uniqueItems = [];
  const seen = new Set();
  
  for (const item of this.items) {
    const productId = item.product.toString();
    if (!seen.has(productId)) {
      seen.add(productId);
      uniqueItems.push(item);
    }
  }
  
  this.items = uniqueItems;
  next();
});

module.exports = mongoose.model('Cart', cartSchema);