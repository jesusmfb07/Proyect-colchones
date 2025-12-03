// src/models/product.js
const mongoose = require('mongoose');

const priceSchema = new mongoose.Schema({
  sizeLabel: { 
    type: String, 
    required: true 
  },
  price: { 
    type: Number, 
    required: true 
  }
});

const productSchema = new mongoose.Schema({
  brand: { 
    type: String, 
    required: true 
  },
  model: { 
    type: String, 
    required: true 
  },
  category: { 
    type: String, 
    required: true,
    enum: ['resortes', 'espuma', 'accesorios']
  },
  prices: [priceSchema]
}, { 
  timestamps: true 
});

module.exports = mongoose.model('Product', productSchema);