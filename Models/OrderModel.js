

const mongoose = require('mongoose');

const orderSchema = new mongoose.Schema({
  cartItems: [
    {
      product: {
        type: Object,
        required: true
      },
      qty: {
        type: Number,
        required: true
      }
    }
  ],
  amount: {
    type: Number,
    required: true
  },
  status: {
    type: String,
    default: 'pending'
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

const orderModel = mongoose.model('Order', orderSchema);
module.exports = orderModel;
