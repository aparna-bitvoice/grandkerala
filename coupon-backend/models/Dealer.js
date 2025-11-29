// models/Dealer.js
const mongoose = require('mongoose');

const dealerSchema = new mongoose.Schema({
  name: { type: String, required: true, unique: true }
});

module.exports = mongoose.model('Dealer', dealerSchema);
