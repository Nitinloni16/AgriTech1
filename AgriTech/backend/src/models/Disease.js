import mongoose from 'mongoose';

const DiseaseSchema = new mongoose.Schema({
  name: { type: String, required: true },
  knName: { type: String },
  scientificName: String,
  severity: String,
  category: String,
  description: String,
  knDescription: String,
  symptoms: [String],
  knSymptoms: [String],
  causes: [String],
  knCauses: [String],
  treatment: [String],
  knTreatment: [String],
  prevention: [String],
  knPrevention: [String],
  conditions: {
    temperature: String,
    humidity: String,
    season: String
  },
  imageUrl: String
}, { timestamps: true });

export default mongoose.model('Disease', DiseaseSchema); 