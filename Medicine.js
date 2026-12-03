const mongoose = require('mongoose');

const medicineSchema = new mongoose.Schema({
  medicine_name: { type: String, required: true, trim: true },
  brand_name: { type: String, trim: true },
  generic_name: { type: String, required: true, trim: true },
  salt_composition: { type: String, required: true },
  category: { type: String, enum: ['tablet', 'capsule', 'syrup', 'injection', 'cream', 'drops', 'powder', 'gel', 'ointment', 'other'], default: 'tablet' },
  price_brand: { type: Number, required: true },
  price_generic: { type: Number, required: true },
  uses: { type: String, default: '' },
  side_effects: { type: String, default: '' },
  manufacturer: { type: String, default: '' },
  dosage: { type: String, default: '' },
  description: { type: String, default: '' },
  searchCount: { type: Number, default: 0 }
}, { timestamps: true });

medicineSchema.index({ medicine_name: 'text', brand_name: 'text', generic_name: 'text', salt_composition: 'text' });

module.exports = mongoose.model('Medicine', medicineSchema);
