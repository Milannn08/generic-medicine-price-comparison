const Medicine = require('../models/Medicine');
const SearchHistory = require('../models/SearchHistory');

exports.searchMedicines = async (req, res) => {
  try {
    const { q, category, page = 1, limit = 12 } = req.query;
    let filter = {};

    if (q) {
      filter.$or = [
        { medicine_name: { $regex: q, $options: 'i' } },
        { brand_name: { $regex: q, $options: 'i' } },
        { generic_name: { $regex: q, $options: 'i' } },
        { salt_composition: { $regex: q, $options: 'i' } }
      ];
    }
    if (category && category !== 'all') {
      filter.category = category;
    }

    const total = await Medicine.countDocuments(filter);
    const medicines = await Medicine.find(filter)
      .skip((page - 1) * limit)
      .limit(parseInt(limit))
      .sort({ searchCount: -1 });

    // Track search if user is authenticated
    if (req.user && q) {
      await SearchHistory.create({ userId: req.user._id, query: q });
    }

    res.json({
      medicines,
      total,
      page: parseInt(page),
      pages: Math.ceil(total / limit)
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.autocomplete = async (req, res) => {
  try {
    const { q } = req.query;
    if (!q || q.length < 2) return res.json([]);

    const suggestions = await Medicine.find({
      $or: [
        { medicine_name: { $regex: q, $options: 'i' } },
        { brand_name: { $regex: q, $options: 'i' } },
        { generic_name: { $regex: q, $options: 'i' } }
      ]
    }).select('medicine_name brand_name generic_name category').limit(8);

    res.json(suggestions);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getMedicine = async (req, res) => {
  try {
    const medicine = await Medicine.findById(req.params.id);
    if (!medicine) return res.status(404).json({ message: 'Medicine not found' });

    // Increment search count
    medicine.searchCount += 1;
    await medicine.save();

    // Find alternatives with same salt composition
    const alternatives = await Medicine.find({
      salt_composition: medicine.salt_composition,
      _id: { $ne: medicine._id }
    }).limit(10);

    res.json({ medicine, alternatives });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.priceComparison = async (req, res) => {
  try {
    const medicine = await Medicine.findById(req.params.id);
    if (!medicine) return res.status(404).json({ message: 'Medicine not found' });

    const savings = medicine.price_brand - medicine.price_generic;
    const savingsPercentage = ((savings / medicine.price_brand) * 100).toFixed(1);

    const alternatives = await Medicine.find({
      salt_composition: medicine.salt_composition,
      _id: { $ne: medicine._id }
    }).select('medicine_name brand_name generic_name price_brand price_generic manufacturer');

    res.json({
      medicine,
      savings,
      savingsPercentage,
      cheaper: medicine.price_generic < medicine.price_brand ? 'generic' : 'branded',
      alternatives
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.calculateSavings = async (req, res) => {
  try {
    const { medicineId, dosesPerDay, period } = req.body; // period: 'monthly' or 'yearly'
    const medicine = await Medicine.findById(medicineId);
    if (!medicine) return res.status(404).json({ message: 'Medicine not found' });

    const days = period === 'yearly' ? 365 : 30;
    const totalDoses = dosesPerDay * days;
    const brandCost = totalDoses * medicine.price_brand;
    const genericCost = totalDoses * medicine.price_generic;
    const totalSavings = brandCost - genericCost;

    res.json({
      medicine: medicine.medicine_name,
      period,
      dosesPerDay,
      brandCost: brandCost.toFixed(2),
      genericCost: genericCost.toFixed(2),
      totalSavings: totalSavings.toFixed(2),
      savingsPercentage: ((totalSavings / brandCost) * 100).toFixed(1)
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getSearchHistory = async (req, res) => {
  try {
    const history = await SearchHistory.find({ userId: req.user._id })
      .populate('medicineId', 'medicine_name brand_name')
      .sort({ timestamp: -1 })
      .limit(20);
    res.json(history);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
