const mongoose = require('mongoose');

const codeSchema = new mongoose.Schema({
  code: {
    type: String,
    required: true,
     unique: true, 
    trim: true
  },
  dealerCode: String,
  uploadedAt: Date,
  used: {
    type: Boolean,
    default: false
  },
  usedAt: Date,
  luckyDrawWinner: {
      type: Boolean,
      default: false
},
luckyDrawWonAt: {
    type: Date
  }
});

// ✅ Explicit collection name: 'coupons'
module.exports = mongoose.model('Code', codeSchema, 'coupons');
