const express = require('express');
const router = express.Router();
const Cart = require('../models/Cart');
const Product = require('../models/Product');
const { protect } = require('../middleware/authMiddleware');

// @desc    Get user's cart
// @route   GET /api/cart
// @access  Private
router.get('/', protect, async (req, res, next) => {
  try {
    let cart = await Cart.findOne({ user: req.user._id })
      .populate('items.product', 'name price imageUrl');

    if (!cart) {
      cart = new Cart({ user: req.user._id, items: [] });
      await cart.save();
    }
    res.json(cart);
  } catch (error) {
    next(error);
  }
});

// @desc    Add item to cart
// @route   POST /api/cart/add
// @access  Private
router.post('/add', protect, async (req, res, next) => {
  const { productId, qty } = req.body;

  if (!productId || !qty || qty <= 0) {
    return res.status(400).json({ message: 'Please provide productId and a positive quantity' });
  }

  try {
    const product = await Product.findById(productId);
    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }

    let cart = await Cart.findOne({ user: req.user._id });

    if (!cart) {
      cart = new Cart({ user: req.user._id, items: [] });
    }

    const existingItemIndex = cart.items.findIndex(
      item => item.product.toString() === productId
    );

    if (existingItemIndex > -1) {
      cart.items[existingItemIndex].qty += qty;
      if (cart.items[existingItemIndex].qty > product.countInStock) {
        cart.items[existingItemIndex].qty = product.countInStock;
      }
    } else {
      if (qty > product.countInStock) {
        return res.status(400).json({
          message: `Quantity (${qty}) exceeds available stock (${product.countInStock}).`
        });
      }
      cart.items.push({
        product: productId,
        name: product.name,
        qty: qty,
        price: product.price,
        image: product.imageUrl,
      });
    }

    cart.updatedAt = Date.now();

    const updatedCart = await cart.save();
    await updatedCart.populate('items.product', 'name price imageUrl');
    res.status(201).json(updatedCart);

  } catch (error) {
    if (error.kind === 'ObjectId') {
      return res.status(400).json({ message: 'Invalid Product ID format' });
    }
    next(error);
  }
});

// @desc    Remove item from cart
// @route   DELETE /api/cart/remove/:productId
// @access  Private
router.delete('/remove/:productId', protect, async (req, res, next) => {
  const { productId } = req.params;

  try {
    let cart = await Cart.findOne({ user: req.user._id });

    if (!cart) {
      return res.status(404).json({ message: 'Cart not found' });
    }

    const initialLength = cart.items.length;
    cart.items = cart.items.filter(item => item.product.toString() !== productId);

    if (cart.items.length === initialLength) {
      return res.status(404).json({ message: 'Item not found in cart' });
    }

    cart.updatedAt = Date.now();

    const updatedCart = await cart.save();
    await updatedCart.populate('items.product', 'name price imageUrl');
    res.json(updatedCart);

  } catch (error) {
    if (error.kind === 'ObjectId') {
      return res.status(400).json({ message: 'Invalid Product ID format' });
    }
    next(error);
  }
});

// @desc    Update item quantity in cart
// @route   PUT /api/cart/update/:productId
// @access  Private
router.put('/update/:productId', protect, async (req, res, next) => {
  const { productId } = req.params;
  const { qty } = req.body;

  if (qty === undefined || qty <= 0) {
    return res.status(400).json({ message: 'Quantity must be a positive number' });
  }

  try {
    let cart = await Cart.findOne({ user: req.user._id });

    if (!cart) {
      return res.status(404).json({ message: 'Cart not found' });
    }

    const itemIndex = cart.items.findIndex(
      item => item.product.toString() === productId
    );

    if (itemIndex === -1) {
      return res.status(404).json({ message: 'Item not found in cart' });
    }

    const product = await Product.findById(productId);
    if (!product) {
      return res.status(404).json({ message: 'Product associated with this cart item not found' });
    }

    if (qty > product.countInStock) {
      return res.status(400).json({
        message: `Quantity (${qty}) exceeds available stock (${product.countInStock}).`
      });
    }

    cart.items[itemIndex].qty = qty;
    cart.updatedAt = Date.now();

    const updatedCart = await cart.save();
    await updatedCart.populate('items.product', 'name price imageUrl');
    res.json(updatedCart);

  } catch (error) {
    if (error.kind === 'ObjectId') {
      return res.status(400).json({ message: 'Invalid Product ID format' });
    }
    next(error);
  }
});

// @desc    Clear entire cart
// @route   DELETE /api/cart
// @access  Private
router.delete('/', protect, async (req, res, next) => {
  try {
    let cart = await Cart.findOne({ user: req.user._id });

    if (!cart) {
      return res.status(404).json({ message: 'Cart not found' });
    }

    cart.items = [];
    cart.updatedAt = Date.now();

    await cart.save();
    res.json({ message: 'Cart cleared successfully' });
  } catch (error) {
    next(error);
  }
});

module.exports = router;
