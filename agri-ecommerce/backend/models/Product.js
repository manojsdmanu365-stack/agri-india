const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Please add a product name'],
    trim: true
  },
  description: {
    type: String,
    required: [true, 'Please add a description']
  },
  price: {
    type: Number,
    required: [true, 'Please add a price'],
    min: 0
  },
  category: {
    type: String,
    required: [true, 'Please add a category'],
    enum: ['seeds', 'fertilizers', 'pesticides', 'tools', 'machinery', 'organic', 'livestock', 'grains', 'vegetables', 'fruits']
  },
  images: [{
    type: String
  }],
  stock: {
    type: Number,
    required: [true, 'Please add stock quantity'],
    min: 0,
    default: 0
  },
  farmer: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  rating: {
    type: Number,
    default: 0,
    min: 0,
    max: 5
  },
  numReviews: {
    type: Number,
    default: 0
  },
  isOrganic: {
    type: Boolean,
    default: false
  },
  unit: {
    type: String,
    default: 'kg',
    enum: ['kg', 'g', 'liter', 'piece', 'bag', 'ton']
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Product', productSchema);
