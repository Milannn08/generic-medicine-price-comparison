require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');

const app = express();

// Connect to MongoDB
connectDB();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.use('/api/auth', require('./routes/auth'));
app.use('/api/medicines', require('./routes/medicines'));
app.use('/api/stores', require('./routes/stores'));
app.use('/api/admin', require('./routes/admin'));
app.use('/api/articles', require('./routes/articles'));

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', message: 'Generic Medicine API is running' });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
