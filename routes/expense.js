const express = require('express');
const Expense = require('../models/Expense');
const auth = require('../middleware/auth');

const router = express.Router();

router.post('/add', auth, async (req, res) => {
  const { amount, description, category } = req.body;

  const expense = await Expense.create({
    amount,
    description,
    category,
    userId: req.userId
  });

  res.json(expense);
});

router.get('/get', auth, async (req, res) => {
  const expenses = await Expense.findAll({
    where: { userId: req.userId }
  });

  res.json(expenses);
});

router.delete('/delete/:id', async (req, res) => {
  try {
    const expenseId = req.params.id;

    const expense = await Expense.findByPk(expenseId);

    if (!expense) {
      return res.status(404).json({ message: 'Expense not found' });
    }

    await expense.destroy();

    res.json({ message: 'Expense deleted successfully' });

  } catch (err) {
    console.log(err);
    res.status(500).json({ message: 'Something went wrong' });
  }
});

module.exports = router;
