const express = require('express');
const router = express.Router();
const Order = require('../models/Order');
const Cart = require('../models/Cart');
const { protect } = require('../middleware/authMiddleware');

// @desc    Create new order from cart
// @route   POST /api/orders
// @access  Private
router.post('/', protect, async (req, res, next) => {
  const { shippingAddress } = req.body;

  try {
    const cart = await Cart.findOne({ user: req.user._id }).populate('items.product');

    if (!cart || cart.items.length === 0) {
      return res.status(400).json({ message: 'Cart is empty' });
    }

    const orderItems = cart.items.map(item => ({
      product: item.product._id || item.product,
      name: item.name,
      quantity: item.qty,
      priceAtPurchase: item.price,
      image: item.image,
    }));

    const totalAmount = cart.items.reduce((total, item) => total + (item.price * item.qty), 0);

    const order = new Order({
      user: req.user._id,
      items: orderItems,
      totalAmount,
      shippingAddress: shippingAddress || {},
      status: 'Pending',
    });

    const createdOrder = await order.save();

    // Clear the cart after order
    cart.items = [];
    cart.updatedAt = Date.now();
    await cart.save();

    res.status(201).json(createdOrder);
  } catch (error) {
    next(error);
  }
});

// @desc    Get logged in user's orders
// @route   GET /api/orders
// @access  Private
router.get('/', protect, async (req, res, next) => {
  try {
    const orders = await Order.find({ user: req.user._id }).sort({ createdAt: -1 });
    res.json(orders);
  } catch (error) {
    next(error);
  }
});

// @desc    Get order by ID
// @route   GET /api/orders/:id
// @access  Private
router.get('/:id', protect, async (req, res, next) => {
  try {
    const order = await Order.findById(req.params.id);

    if (!order) {
      return res.status(404).json({ message: 'Order not found' });
    }

    if (order.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized to view this order' });
    }

    res.json(order);
  } catch (error) {
    if (error.kind === 'ObjectId') {
      return res.status(400).json({ message: 'Invalid Order ID format' });
    }
    next(error);
  }
});

module.exports = router;
