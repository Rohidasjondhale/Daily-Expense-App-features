const Sequelize = require('sequelize');
const sequelize = require('../config/database');

const Expense = sequelize.define('expense', {
  id: {
    type: Sequelize.INTEGER,
    autoIncrement: true,
    primaryKey: true
  },
  amount: Sequelize.FLOAT,
  description: Sequelize.STRING,
  category: Sequelize.STRING,
  userId: Sequelize.INTEGER   
});

module.exports = Expense;
