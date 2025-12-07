const { DataTypes } = require('sequelize');
const sequelize = require('../config');

const User = sequelize.define('User', {
  username: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true
  },
  password: { // In a real app, this would be hashed
    type: DataTypes.STRING,
    allowNull: false
  },
  currency: {
    type: DataTypes.INTEGER,
    defaultValue: 0
  },
  xp: {
    type: DataTypes.INTEGER,
    defaultValue: 0
  }
});

module.exports = User;
