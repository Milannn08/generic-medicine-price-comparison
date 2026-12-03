const User = require('../models/User');
const Medicine = require('../models/Medicine');
const SearchHistory = require('../models/SearchHistory');
const csv = require('csv-parser');
const fs = require('fs');

exports.getAnalytics = async (req, res) => {
  try {
    const totalUsers = await User.countDocuments({ role: 'user' });
    const totalMedicines = await Medicine.countDocuments();
    const totalSearches = await SearchHistory.countDocuments();

    // Most searched medicines
    const topMedicines = await Medicine.find().sort({ searchCount: -1 }).limit(10)
      .select('medicine_name brand_name searchCount price_brand price_generic');

    // Category distribution
    const categoryStats = await Medicine.aggregate([
      { $group: { _id: '$category', count: { $sum: 1 } } },
      { $sort: { count: -1 } }
    ]);

    // Average savings
    const savingsData = await Medicine.aggregate([
      { $project: { savings: { $subtract: ['$price_brand', '$price_generic'] }, price_brand: 1 } },
      { $group: { _id: null, avgSavings: { $avg: '$savings' }, totalSavings: { $sum: '$savings' }, avgBrandPrice: { $avg: '$price_brand' } } }
    ]);

    // Recent searches (last 7 days)
    const weekAgo = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000);
    const recentSearches = await SearchHistory.aggregate([
      { $match: { timestamp: { $gte: weekAgo } } },
      { $group: { _id: { $dateToString: { format: '%Y-%m-%d', date: '$timestamp' } }, count: { $sum: 1 } } },
      { $sort: { _id: 1 } }
    ]);

    res.json({
      totalUsers,
      totalMedicines,
      totalSearches,
      topMedicines,
      categoryStats,
      savingsData: savingsData[0] || { avgSavings: 0, totalSavings: 0 },
      recentSearches
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.addMedicine = async (req, res) => {
  try {
    const medicine = await Medicine.create(req.body);
    res.status(201).json(medicine);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.updateMedicine = async (req, res) => {
  try {
    const medicine = await Medicine.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!medicine) return res.status(404).json({ message: 'Medicine not found' });
    res.json(medicine);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.deleteMedicine = async (req, res) => {
  try {
    const medicine = await Medicine.findByIdAndDelete(req.params.id);
    if (!medicine) return res.status(404).json({ message: 'Medicine not found' });
    res.json({ message: 'Medicine deleted' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.uploadCSV = async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ message: 'No file uploaded' });
    const results = [];
    fs.createReadStream(req.file.path)
      .pipe(csv())
      .on('data', (data) => {
        results.push({
          medicine_name: data.medicine_name || data.Medicine_Name || '',
          brand_name: data.brand_name || data.Brand_Name || '',
          generic_name: data.generic_name || data.Generic_Name || '',
          salt_composition: data.salt_composition || data.Salt_Composition || '',
          category: (data.category || data.Category || 'tablet').toLowerCase(),
          price_brand: parseFloat(data.price_brand || data.Price_Brand || 0),
          price_generic: parseFloat(data.price_generic || data.Price_Generic || 0),
          uses: data.uses || data.Uses || '',
          side_effects: data.side_effects || data.Side_Effects || '',
          manufacturer: data.manufacturer || data.Manufacturer || '',
          dosage: data.dosage || data.Dosage || ''
        });
      })
      .on('end', async () => {
        const imported = await Medicine.insertMany(results, { ordered: false });
        fs.unlinkSync(req.file.path);
        res.json({ message: `Successfully imported ${imported.length} medicines`, count: imported.length });
      })
      .on('error', (err) => {
        res.status(500).json({ message: 'Error parsing CSV: ' + err.message });
      });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getUsers = async (req, res) => {
  try {
    const users = await User.find({ role: 'user' }).select('-password').sort({ createdAt: -1 });
    res.json(users);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.toggleBlockUser = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) return res.status(404).json({ message: 'User not found' });
    user.blocked = !user.blocked;
    await user.save();
    res.json({ message: `User ${user.blocked ? 'blocked' : 'unblocked'}`, user });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
