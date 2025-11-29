const express = require('express');
const router = express.Router();
const Dealer = require('../models/Dealer');

// Add a dealer (POST)
router.post('/add', async (req, res) => {
  try {
    const { name } = req.body;
    const existing = await Dealer.findOne({ name });
    if (existing) return res.status(409).json({ message: "Dealer already exists" });

    const dealer = new Dealer({ name });
    await dealer.save();
    res.json({ message: "Dealer added successfully", dealer });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to add dealer" });
  }
});

// Get all dealers (GET)
router.get('/', async (req, res) => {
  try {
    const dealers = await Dealer.find().sort({ name: 1 });
    const names = dealers.map(d => d.name);
    res.json(names);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to fetch dealers" });
  }
});

module.exports = router;
