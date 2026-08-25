// Catches errors thrown/passed via next() from any controller. Centralizing
// this here means controllers never format error responses themselves.
function errorHandler(err, req, res, next) {
  console.error(err.stack);

  // Malformed MongoDB ObjectId (e.g. GET /api/products/not-a-valid-id)
  if (err.name === 'CastError') {
    return res.status(400).json({ success: false, message: 'Invalid ID format' });
  }

  // Mongoose schema validation failures
  if (err.name === 'ValidationError') {
    return res.status(400).json({ success: false, message: 'Invalid request data' });
  }

  res.status(err.statusCode || 500).json({
    success: false,
    message: 'Something went wrong on our end. Please try again.',
  });
}

// Catches requests to routes that don't exist.
function notFound(req, res, next) {
  res.status(404).json({ success: false, message: `Route not found: ${req.originalUrl}` });
}

module.exports = { errorHandler, notFound };
