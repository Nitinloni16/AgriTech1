import mongoose from 'mongoose';

const FieldSchema = new mongoose.Schema({
  name: { type: String, required: true },
  location: String,
  area: Number,
  variety: String,
  plantedDate: String,
  status: { type: String, enum: ['Healthy', 'At Risk', 'Critical', 'Harvested'], default: 'Healthy' },
  lastScanned: String,
  diseasesDetected: { type: Number, default: 0 },
  healthScore: { type: Number, default: 100 },
  notes: String
}, { timestamps: true });

export default mongoose.model('Field', FieldSchema); 