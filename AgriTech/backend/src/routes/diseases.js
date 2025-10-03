import express from 'express';
import Disease from '../models/Disease.js';

const router = express.Router();

// Get all diseases
router.get('/', async (req, res) => {
  try {
    const diseases = await Disease.find();
    res.json(diseases);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Create a new disease
router.post('/', async (req, res) => {
  try {
    const disease = new Disease(req.body);
    await disease.save();
    res.status(201).json(disease);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Update a disease
router.put('/:id', async (req, res) => {
  try {
    const disease = await Disease.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!disease) return res.status(404).json({ error: 'Disease not found' });
    res.json(disease);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Delete a disease
router.delete('/:id', async (req, res) => {
  try {
    const disease = await Disease.findByIdAndDelete(req.params.id);
    if (!disease) return res.status(404).json({ error: 'Disease not found' });
    res.json({ message: 'Disease deleted' });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

export default router; 