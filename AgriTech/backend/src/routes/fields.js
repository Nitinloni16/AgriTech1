import express from 'express';
import Field from '../models/Field.js';

const router = express.Router();

// Get all fields
router.get('/', async (req, res) => {
  try {
    const fields = await Field.find();
    res.json(fields);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Create a new field
router.post('/', async (req, res) => {
  try {
    const field = new Field(req.body);
    await field.save();
    res.status(201).json(field);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Update a field
router.put('/:id', async (req, res) => {
  try {
    const field = await Field.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!field) return res.status(404).json({ error: 'Field not found' });
    res.json(field);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Delete a field
router.delete('/:id', async (req, res) => {
  try {
    const field = await Field.findByIdAndDelete(req.params.id);
    if (!field) return res.status(404).json({ error: 'Field not found' });
    res.json({ message: 'Field deleted' });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

export default router; 