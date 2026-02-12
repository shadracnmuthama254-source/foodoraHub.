const Order = require('../models/Order');
const Cart = require('../models/Cart');

exports.placeOrder = async (req, res) => {
  try {
    const cart = await Cart.findOne({ userId: req.user.id }).populate('items.foodItemId');
    if (!cart || cart.items.length === 0) return res.status(400).json({ message: 'Cart is empty' });
    const totalPrice = cart.items.reduce((sum, item) => sum + item.quantity * item.foodItemId.price, 0);
    const order = new Order({
      userId: req.user.id,
      items: cart.items.map(item => ({
        foodItemId: item.foodItemId._id,
        quantity: item.quantity,
        price: item.foodItemId.price,
      })),
      totalPrice,
    });
    await order.save();
    await Cart.findOneAndDelete({ userId: req.user.id });
    res.status(201).json(order);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getOrderHistory = async (req, res) => {
  try {
    const orders = await Order.find({ userId: req.user.id }).populate('items.foodItemId');
    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getVendorOrders = async (req, res) => {
  try {
    const orders = await Order.find().populate('items.foodItemId').populate('userId', 'name');
    const vendorOrders = orders.filter(order =>
      order.items.some(item => item.foodItemId.vendorId.toString() === req.user.id)
    );
    res.json(vendorOrders);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getAllOrders = async (req, res) => {
  try {
    const orders = await Order.find().populate('items.foodItemId').populate('userId', 'name');
    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};