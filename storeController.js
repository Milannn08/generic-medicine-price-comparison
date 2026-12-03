const Store = require('../models/Store');

exports.searchStores = async (req, res) => {
  try {
    const { city, state } = req.query;
    let filter = {};
    if (city) filter.city = { $regex: city, $options: 'i' };
    if (state) filter.state = { $regex: state, $options: 'i' };

    const stores = await Store.find(filter).sort({ city: 1 });
    res.json(stores);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getAllStores = async (req, res) => {
  try {
    const stores = await Store.find().sort({ state: 1, city: 1 });
    res.json(stores);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
