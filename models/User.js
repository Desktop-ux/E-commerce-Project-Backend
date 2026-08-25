const mongoose = require('mongoose');

// Auth is out of scope for this assessment — this model exists to show
// how the schema would support it (Order.userId references this).
const userSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  email: { type: String, required: true, unique: true, lowercase: true, trim: true },
  passwordHash: { type: String, required: true },
  createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model('User', userSchema);
