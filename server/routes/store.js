const express = require('express');
const router = express.Router();
const User = require('../models/User');
const Inventory = require('../models/Inventory');

const ITEMS = {
  'theme-dark': { cost: 100, type: 'theme' },
  'theme-retro': { cost: 200, type: 'theme' },
  'audio-square': { cost: 150, type: 'audio' },
  'audio-sawtooth': { cost: 300, type: 'audio' }
};

router.get('/items', (req, res) => {
  res.json(ITEMS);
});

router.post('/buy', async (req, res) => {
  try {
    const { userId, itemId } = req.body;
    const item = ITEMS[itemId];
    if (!item) return res.status(404).json({ error: 'Item not found' });

    const user = await User.findByPk(userId);
    if (user.currency < item.cost) {
      return res.status(400).json({ error: 'Not enough currency' });
    }

    user.currency -= item.cost;
    await user.save();

    await Inventory.create({
      UserId: userId,
      itemId,
      itemType: item.type,
      isActive: false
    });

    res.json({ success: true, currency: user.currency });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
