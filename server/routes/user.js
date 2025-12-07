const express = require('express');
const router = express.Router();
const User = require('../models/User');
const Inventory = require('../models/Inventory');
const UserProgress = require('../models/UserProgress');

// Get Profile
router.get('/:id', async (req, res) => {
  try {
    const user = await User.findByPk(req.params.id, {
      include: [Inventory, UserProgress]
    });
    if (user) res.json(user);
    else res.status(404).json({ error: 'User not found' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Add Currency/XP
router.post('/:id/reward', async (req, res) => {
  try {
    const { currency, xp } = req.body;
    const user = await User.findByPk(req.params.id);
    user.currency += currency || 0;
    user.xp += xp || 0;
    await user.save();
    res.json(user);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Update Settings (Active Inventory)
router.post('/:id/equip', async (req, res) => {
  try {
    const { itemId, itemType } = req.body;
    const userId = req.params.id;

    // Deactivate current active item of that type
    await Inventory.update({ isActive: false }, { where: { UserId: userId, itemType } });

    // Activate new item
    await Inventory.update({ isActive: true }, { where: { UserId: userId, itemId, itemType } });

    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
