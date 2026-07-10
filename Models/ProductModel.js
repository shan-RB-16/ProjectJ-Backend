const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  name: { type: String, required: true },
  price: { type: Number, required: true },        
  description: { type: String },
  ratings: { type: Number },                
  images: [
    {
      image: String,
    },
  ],
  category: { type: String },
  seller: { type: String },
  stock: { type: Number },                      
  numberOfReviews: { type: Number },
  createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model('Product', productSchema);
