const Category = require('../models/Category');

// GET /api/categories
async function getCategories(req, res, next) {
  try {
    const categories = await Category.find().sort({ name: 1 });
    res.status(200).json({ success: true, data: categories, count: categories.length });
  } catch (error) {
    next(error);
  }
}

module.exports = { getCategories };
