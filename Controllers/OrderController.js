

const orderModel = require('../Models/OrderModel');
const productModel = require('../Models/ProductModel');

exports.createOrder = async (req, res) => {
  try {
    const cartItems = req.body;

    if (!Array.isArray(cartItems) || cartItems.length === 0) {
      return res.status(400).json({ success: false, message: 'Cart is empty' });
    }

    const amount = cartItems.reduce(
      (acc, item) => acc + item.product.price * item.qty,
      0
    );

    const order = await orderModel.create({
      cartItems,
      amount,
      status: 'pending'
    });

    // Correct async loop using for...of
    for (const item of cartItems) {
      const product = await productModel.findById(item.product._id);
      if (product) {
        product.stock -= item.qty;
        await product.save();
      }
    }

    res.status(201).json({
      success: true,
      order
    });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Order failed', error });
  }
};
