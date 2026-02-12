const FoodItem = require('../models/FoodItem');

exports.getAllFood = async (req, res) => {
  try {
    const food = await FoodItem.find().populate('vendorId', 'name');
    res.json(food);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.addFood = async (req, res) => {
  const { name, price, category, image } = req.body;
  try {
    const food = new FoodItem({ name, price, category, image, vendorId: req.user.id });
    await food.save();
    res.status(201).json(food);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

exports.updateFood = async (req, res) => {
  try {
    const food = await FoodItem.findOneAndUpdate(
      { _id: req.params.id, vendorId: req.user.id },
      req.body,
      { new: true }
    );
    if (!food) return res.status(404).json({ message: 'Food not found' });
    res.json(food);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.deleteFood = async (req, res) => {
  try {
    const food = await FoodItem.findOneAndDelete({ _id: req.params.id, vendorId: req.user.id });
    if (!food) return res.status(404).json({ message: 'Food not found' });
    res.json({ message: 'Food deleted' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};