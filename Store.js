const mongoose = require('mongoose');

const storeSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  address: { type: String, required: true },
  city: { type: String, required: true, trim: true },
  state: { type: String, required: true, trim: true },
  pincode: { type: String, trim: true },
  lat: { type: Number },
  lng: { type: Number },
  phone: { type: String, default: '' },
  timings: { type: String, default: '9:00 AM - 9:00 PM' }
}, { timestamps: true });

storeSchema.index({ city: 1, state: 1 });

module.exports = mongoose.model('Store', storeSchema);
