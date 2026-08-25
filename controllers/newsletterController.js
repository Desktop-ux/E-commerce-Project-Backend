const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// POST /api/newsletter
// No external email service — just validates and confirms, per spec.
async function subscribe(req, res, next) {
  try {
    const { email } = req.body;

    if (!email || typeof email !== 'string') {
      return res.status(400).json({ success: false, message: 'Email is required' });
    }
    if (!EMAIL_PATTERN.test(email.trim())) {
      return res.status(400).json({ success: false, message: 'Enter a valid email address' });
    }

    res.status(200).json({ success: true, message: 'Subscribed successfully' });
  } catch (error) {
    next(error);
  }
}

module.exports = { subscribe };
