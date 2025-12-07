const { DataTypes } = require('sequelize');
const sequelize = require('../config');
const User = require('./User');

const UserProgress = sequelize.define('UserProgress', {
  lessonId: {
    type: DataTypes.STRING,
    allowNull: false
  },
  completed: {
    type: DataTypes.BOOLEAN,
    defaultValue: false
  }
});

UserProgress.belongsTo(User);
User.hasMany(UserProgress);

module.exports = UserProgress;
