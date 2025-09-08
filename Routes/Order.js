

const express = require('express');
const router = express.Router();
const { createOrder } = require('../Controllers/OrderController');

router.post('/order', createOrder);

module.exports = router;
