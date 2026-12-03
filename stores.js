const express = require('express');
const router = express.Router();
const { searchStores, getAllStores } = require('../controllers/storeController');

router.get('/search', searchStores);
router.get('/', getAllStores);

module.exports = router;
