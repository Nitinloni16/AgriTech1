import mongoose from 'mongoose';

const DetectionSchema = new mongoose.Schema({
  fieldId: { type: mongoose.Schema.Types.ObjectId, ref: 'Field', required: true },
  disease: String,
  severity: String,
  date: String,
  status: String,
  confidence: Number,
  imageUrl: String,
  notes: String
}, { timestamps: true });

export default mongoose.model('Detection', DetectionSchema); 