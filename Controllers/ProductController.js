const ProductModel=require('../Models/ProductModel');


//GET Products API-/apiv1/products
// exports.getProducts=async(req,res,next)=>{
//     const query = req.query.keyword?{name:{
//     $regex:req.query.keyword,
//     $options:'i'
// } }:{}

// const products= await ProductModel.find(query);
// res.json({
//     success:true,
//     products
// })
// }

const Product = require("../Models/ProductModel");

// GET /api/v1/products
exports.getProducts = async (req, res, next) => {
  try {
    // If query contains ?keyword=something → search by product name
    const query = req.query.keyword
      ? {
          name: {
            $regex: req.query.keyword,
            $options: "i", // case-insensitive
          },
        }
      : {};

    const products = await Product.find(query);

    res.status(200).json({
      success: true,
      count: products.length,
      products,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

//GET SingleProducts API-/apiv1/products/:id
exports.getSingleProducts=async (req,res,next)=>{
   
   

    try {
        console.log(req.params.id,'ID')
        const product = await ProductModel.findById(req.params.id);
        
        res.json({
            success:true,
            product
        })

    } catch (error) {
         res.status(404).json({
        success:false,
        message:'cant get product'
    })
    }

   
    }