const express = require('express');
const { placeOrder, getOrderHistory, getVendorOrders, getAllOrders } = require('../controllers/orderController');
const { auth, roleAuth } = require('../middleware/authMiddleware');
const router = express.Router();

router.post('/', auth, placeOrder);
router.get('/history', auth, getOrderHistory);
router.get('/vendor', auth, roleAuth(['vendor']), getVendorOrders);
router.get('/', auth, roleAuth(['admin']), getAllOrders);

module.exports = router;