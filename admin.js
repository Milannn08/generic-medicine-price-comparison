const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const { protect, adminOnly } = require('../middleware/auth');
const { getAnalytics, addMedicine, updateMedicine, deleteMedicine, uploadCSV, getUsers, toggleBlockUser } = require('../controllers/adminController');

const upload = multer({ dest: path.join(__dirname, '../uploads/') });

router.use(protect, adminOnly);

router.get('/analytics', getAnalytics);
router.post('/medicines', addMedicine);
router.put('/medicines/:id', updateMedicine);
router.delete('/medicines/:id', deleteMedicine);
router.post('/upload-csv', upload.single('file'), uploadCSV);
router.get('/users', getUsers);
router.put('/users/:id/block', toggleBlockUser);

module.exports = router;
