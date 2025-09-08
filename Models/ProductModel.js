// const mongoose=require('mongoose');

// const productSchema = new mongoose.Schema({
//     name: String,
//     price:String,
//     description:String,
//     rating:String,
//     images:[{
//         image:String,
// }],
// category:String,
// seller:String,
// stock:String,
// numberOfReviews:String,
// createdAt:Date

// })

// const productModel= mongoose.model('Product', productSchema);
// module.exports=productModel;

const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  name: { type: String, required: true },
  price: { type: Number, required: true },         // Number, not String
  description: { type: String },
  ratings: { type: Number },                       // ✅ must match Atlas field name
  images: [
    {
      image: String,
    },
  ],
  category: { type: String },
  seller: { type: String },
  stock: { type: Number },                         // Number, not String
  numberOfReviews: { type: Number },
  createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model('Product', productSchema);
