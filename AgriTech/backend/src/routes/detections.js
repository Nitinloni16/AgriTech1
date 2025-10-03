import express from 'express';
import Detection from '../models/Detection.js';

const router = express.Router();

// Get all detections
router.get('/', async (req, res) => {
  try {
    const detections = await Detection.find().populate('fieldId');
    res.json(detections);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Create a new detection
router.post('/', async (req, res) => {
  try {
    const detection = new Detection(req.body);
    console.log(detection);
    await detection.save();
    res.status(201).json(detection);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Update a detection
router.put('/:id', async (req, res) => {
  try {
    const detection = await Detection.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!detection) return res.status(404).json({ error: 'Detection not found' });
    res.json(detection);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Delete a detection
router.delete('/:id', async (req, res) => {
  try {
    const detection = await Detection.findByIdAndDelete(req.params.id);
    if (!detection) return res.status(404).json({ error: 'Detection not found' });
    res.json({ message: 'Detection deleted' });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

export default router; 