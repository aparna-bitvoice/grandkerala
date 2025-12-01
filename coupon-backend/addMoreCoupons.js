const mongoose = require('mongoose');

// Connect to MongoDB
mongoose.connect('mongodb://localhost:27017/grandkeralafest', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});

const codeSchema = new mongoose.Schema({
  code: String,
  dealerCode: String,
  uploadedAt: Date,
  used: { type: Boolean, default: false },
  usedAt: Date,
});

const Code = mongoose.model('Code', codeSchema, 'coupons');

// Sample data
const moreCoupons = [
  {
    code: "NEW111",
    dealerCode: "DEALER1",
    uploadedAt: new Date("2025-07-23T09:30:00Z"),
    used: false
  },
  {
    code: "NEW222",
    dealerCode: "DEALER1",
    uploadedAt: new Date("2025-07-24T10:00:00Z"),
    used: true,
    usedAt: new Date("2025-07-25T08:00:00Z")
  },
    {
    code: "NEW223",
    dealerCode: "DEALER1",
    uploadedAt: new Date("2025-07-24T10:00:00Z"),
    used: true,
    usedAt: new Date("2025-07-25T08:00:00Z")
  },
  {
    code: "NEW333",
    dealerCode: "DEALER2",
    uploadedAt: new Date("2025-07-25T11:00:00Z"),
    used: false
  },
  {
    code: "NEW444",
    dealerCode: "DEALER3",
    uploadedAt: new Date("2025-07-24T15:00:00Z"),
    used: false
  },
  {
    code: "NEW555",
    dealerCode: "DEALER3",
    uploadedAt: new Date("2025-07-25T09:00:00Z"),
    used: true,
    usedAt: new Date("2025-07-25T10:00:00Z")
  },
  {
    code: "NEW555",
    dealerCode: "DEALER3",
    uploadedAt: new Date("2025-07-25T09:00:00Z"),
    used: true,
    usedAt: new Date("2025-07-25T10:00:00Z")
  }
];

// Insert data
Code.insertMany(moreCoupons)
  .then(() => {
    console.log("✅ More coupons inserted successfully.");
    mongoose.connection.close();
  })
  .catch((err) => {
    console.error("❌ Error inserting coupons:", err);
    mongoose.connection.close();
  });
