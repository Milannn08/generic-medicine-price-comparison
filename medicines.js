const express = require('express');
const router = express.Router();
const { searchMedicines, autocomplete, getMedicine, priceComparison, calculateSavings, getSearchHistory } = require('../controllers/medicineController');
const { protect } = require('../middleware/auth');

router.get('/search', (req, res, next) => {
  // Optionally attach user for tracking
  const token = req.headers.authorization?.split(' ')[1];
  if (token) {
    const jwt = require('jsonwebtoken');
    try {
      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      const User = require('../models/User');
      User.findById(decoded.id).select('-password').then(user => {
        req.user = user;
        next();
      });
    } catch (e) { next(); }
  } else { next(); }
}, searchMedicines);

router.get('/autocomplete', autocomplete);
router.get('/history', protect, getSearchHistory);
router.get('/:id', getMedicine);
router.get('/compare/:id', priceComparison);
router.post('/savings', calculateSavings);

module.exports = router;
