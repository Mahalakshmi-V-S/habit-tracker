const express = require('express');
const HabitProgress = require('../models/HabitProgress');

const router = express.Router();

// GET /api/progress - Return all habit progress records
router.get('/', async (req, res, next) => {
  try {
    const progress = await HabitProgress.find().sort({ habitId: 1, dayIndex: 1 });
    res.json(progress);
  } catch (err) {
    next(err);
  }
});

// POST /api/progress - Save or update progress for a habit
router.post('/', async (req, res, next) => {
  try {
    const { habitId, dayIndex, completed } = req.body;

    if (!habitId) {
      return res.status(400).json({ error: 'habitId is required' });
    }
    if (dayIndex === undefined || dayIndex === null) {
      return res.status(400).json({ error: 'dayIndex is required' });
    }
    if (dayIndex < 0 || dayIndex > 27) {
      return res.status(400).json({ error: 'dayIndex must be between 0 and 27' });
    }
    if (typeof completed !== 'boolean') {
      return res.status(400).json({ error: 'completed must be a boolean' });
    }

    // Upsert: overwrite existing data for same habit + day
    const updated = await HabitProgress.findOneAndUpdate(
      { habitId, dayIndex },
      { completed },
      { new: true, upsert: true, setDefaultsOnInsert: true }
    );

    res.status(201).json(updated);
  } catch (err) {
    // Handle duplicate key errors from unique index
    if (err.code === 11000) {
      return res.status(409).json({ error: 'Duplicate progress entry' });
    }
    next(err);
  }
});

module.exports = router;



