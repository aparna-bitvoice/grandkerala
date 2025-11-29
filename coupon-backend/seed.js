const mongoose = require('mongoose');

// ✅ Match your schema
const codeSchema = new mongoose.Schema({
  code: String,
  dealerCode: String,
  uploadedAt: Date,
  used: Boolean,
  usedAt: Date
});

const Code = mongoose.model('Code', codeSchema, 'coupons');

const run = async () => {
  await mongoose.connect('mongodb://localhost:27017/grandkeralafest');

  // await Code.deleteMany({}); // clear old data

  const sampleData = [
    {
      code: "UVW123",
      dealerCode: "DEALER1",
      uploadedAt: new Date("2025-07-25T10:00:00Z"),
      used: false
    },
  ];

  await Code.insertMany(sampleData);
  console.log("✅ Sample coupons inserted.");
  process.exit();
};

run().catch(err => {
  console.error("❌ Error:", err);
  process.exit(1);
});
