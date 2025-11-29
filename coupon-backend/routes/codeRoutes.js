const express = require('express');
const router = express.Router();
const multer = require('multer');
const csvtojson = require("csvtojson");
const xlsx = require('xlsx');
const fs = require('fs');
//const path = require('path');
const Code = require('../models/Code');
const upload = multer({ dest: 'uploads/' });
//const axios = require('axios');


// Validate code
router.post('/validate-code', async (req, res) => {
  const inputCode = req.body.code?.trim();

  console.log("🔍 Incoming:", inputCode);

  try {
    const coupon = await Code.findOne({ code: inputCode });

    console.log("✅ Matched:", coupon);

    if (!coupon) return res.json({ status: 'Invalid Code' , message: 'Coupon not found'});

    if (coupon.used) return res.json({ status: 'Already Used' , message: 'Coupon already used'});

    // ✅ Mark as used automatically here
    coupon.used = true;
    coupon.usedAt = new Date();
    await coupon.save();

    return res.json({ status: 'Success' });

  } catch (err) {
    console.error("❌ Error:", err);
    return res.status(500).json({ status: 'Server Error' });
  }
});


// Random unused code by dealer and date range + mark as used
router.post('/random-code', async (req, res) => {
  const { dealerCode, startDate, endDate } = req.body;

  if (!startDate || !endDate) {
    return res.status(400).json({ message: 'Missing filter parameters' });
  }

  const start = new Date(startDate);
  const end = new Date(endDate);

  try {

     const query = {
      used: true,
      luckyDrawWinner: { $ne: true }, // ✅ Not already a winner
      usedAt: { $gte: start, $lte: end }
    };

    if (dealerCode !== 'ALL') {
      query.dealerCode = dealerCode;
    }

   
    const [randomCoupon] = await Code.aggregate([
  { $match: query },
  { $sample: { size: 1 } }
]);
    if (!randomCoupon) {
      return res.json({ message: 'No eligible used coupon found for lucky draw.' });
    }
    // ✅ Mark the selected coupon as a lucky draw winner
await Code.findByIdAndUpdate(
  randomCoupon._id,
  { $set: {
      luckyDrawWinner: true,
      luckyDrawWonAt: new Date() // Save the time of winning
    } }
);

    res.json({ code: randomCoupon.code });
  } catch (err) {
    console.error("❌ Error fetching random code:", err);
    res.status(500).json({ message: 'Internal server error' });
  }
});


router.post('/upload-codes', upload.single('file'), async (req, res) => {
  try {
    const filePath = req.file.path; // ✅ Get path to uploaded file

    const workbook = xlsx.readFile(filePath);
    const sheetName = workbook.SheetNames[0];
    const data = xlsx.utils.sheet_to_json(workbook.Sheets[sheetName]);

    // Optional: cleanup file
    fs.unlinkSync(filePath);

    // Add default "used: false" if not present
    const docs = data.map(row => ({
      code: row.code,
      dealerCode: row.dealerCode,
      uploadedAt: new Date(row.uploadedAt),
      used: false,
      luckyDrawWinner: false
    }));

     const existingCodes = await Code.find({ code: { $in: docs.map(d => d.code) } }).distinct('code');
    const filteredDocs = docs.filter(d => !existingCodes.includes(d.code));

    await Code.insertMany(filteredDocs, { ordered: false });
    res.json({
      message: "✅ Upload completed",
      inserted: filteredDocs.length,
  skipped: docs.length - filteredDocs.length
    });

  } catch (err) {
    console.error("❌ Upload error:", err);
    res.status(500).json({ message: "❌ Failed to upload file." });
  }
});

module.exports = router;
