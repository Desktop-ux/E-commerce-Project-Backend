const mongoose = require('mongoose');
const Product = require('../models/Product');

const SORT_MAP = {
  'price-asc': { price: 1 },
  'price-desc': { price: -1 },
  rating: { rating: -1 },
};

// GET /api/products
// Supports ?category=, ?search=, ?sort=, ?featured=
async function getProducts(req, res, next) {
  try {
    const { category, search, sort, featured } = req.query;
    const filter = {};

    if (category) filter.category = category;
    if (featured === 'true') filter.featured = true;
    if (search) filter.$text = { $search: search };

    const sortOption = SORT_MAP[sort] || { createdAt: -1 };

    const products = await Product.find(filter).sort(sortOption);

    res.status(200).json({ success: true, data: products, count: products.length });
  } catch (error) {
    next(error);
  }
}

// GET /api/products/:id
async function getProductById(req, res, next) {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ success: false, message: 'Invalid product ID' });
    }

    const product = await Product.findById(id);

    if (!product) {
      return res.status(404).json({ success: false, message: 'Product not found' });
    }

    res.status(200).json({ success: true, data: product });
  } catch (error) {
    next(error);
  }
}

module.exports = { getProducts, getProductById };
