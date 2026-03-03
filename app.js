const express = require('express');
const path = require('path');

const authRoutes = require('./routes/auth');
const expenseRoutes = require('./routes/expense');

const app = express();

app.use(express.json());

// ✅ FIRST API routes
app.use('/auth', authRoutes);
app.use('/expense', expenseRoutes);

// ✅ THEN static folder
app.use(express.static(path.join(__dirname, '../frontend')));

app.listen(3000, () => {
  console.log('Server running on port 3000');
});
