const express = require('express');
const router = express.Router();
const User = require('../models/User');
const Inventory = require('../models/Inventory');

// Register
router.post('/register', async (req, res) => {
  try {
    const { username, password } = req.body;
    const user = await User.create({ username, password });

    // Give default items
    await Inventory.create({ UserId: user.id, itemId: 'default-theme', itemType: 'theme', isActive: true });
    await Inventory.create({ UserId: user.id, itemId: 'default-audio', itemType: 'audio', isActive: true });

    res.json({ success: true, userId: user.id });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// Login (Simplified)
router.post('/login', async (req, res) => {
  try {
    const { username, password } = req.body;
    const user = await User.findOne({ where: { username, password } });
    if (user) {
      res.json({ success: true, userId: user.id });
    } else {
      res.status(401).json({ error: 'Invalid credentials' });
    }
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
