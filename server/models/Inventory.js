const { DataTypes } = require('sequelize');
const sequelize = require('../config');
const User = require('./User');

const Inventory = sequelize.define('Inventory', {
  itemId: {
    type: DataTypes.STRING,
    allowNull: false
  },
  itemType: {
    type: DataTypes.ENUM('theme', 'audio'),
    allowNull: false
  },
  isActive: {
    type: DataTypes.BOOLEAN,
    defaultValue: false
  }
});

Inventory.belongsTo(User);
User.hasMany(Inventory);

module.exports = Inventory;
