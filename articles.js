const express = require('express');
const router = express.Router();
const { protect, adminOnly } = require('../middleware/auth');
const { getArticles, getArticle, createArticle, updateArticle, deleteArticle } = require('../controllers/articleController');

router.get('/', getArticles);
router.get('/:id', getArticle);
router.post('/', protect, adminOnly, createArticle);
router.put('/:id', protect, adminOnly, updateArticle);
router.delete('/:id', protect, adminOnly, deleteArticle);

module.exports = router;
