const express = require('express');
const { getAllFood, addFood, updateFood, deleteFood } = require('../controllers/foodController');
const { auth, roleAuth } = require('../middleware/authMiddleware');
const router = express.Router();

router.get('/', getAllFood);
router.post('/', auth, roleAuth(['vendor']), addFood);
router.put('/:id', auth, roleAuth(['vendor']), updateFood);
router.delete('/:id', auth, roleAuth(['vendor']), deleteFood);

module.exports = router;