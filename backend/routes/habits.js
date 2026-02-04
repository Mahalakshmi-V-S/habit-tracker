const express = require('express');
const Habit = require('../models/Habit');
const HabitProgress = require('../models/HabitProgress');

const router = express.Router();

// GET /api/habits - Return all habits
router.get('/', async (req, res, next) => {
  try {
    const habits = await Habit.find().sort({ createdAt: 1 });
    res.json(habits);
  } catch (err) {
    next(err);
  }
});

// POST /api/habits - Create a new habit
router.post('/', async (req, res, next) => {
  try {
    const { name } = req.body;

    if (!name || !name.trim()) {
      return res.status(400).json({ error: 'Habit name is required' });
    }

    const habit = new Habit({ name: name.trim() });
    const saved = await habit.save();
    res.status(201).json(saved);
  } catch (err) {
    next(err);
  }
});

// PUT /api/habits/:id - Update habit name
router.put('/:id', async (req, res, next) => {
  try {
    const { name } = req.body;
    const { id } = req.params;

    if (!name || !name.trim()) {
      return res.status(400).json({ error: 'Habit name is required' });
    }

    const updated = await Habit.findByIdAndUpdate(
      id,
      { name: name.trim() },
      { new: true }
    );

    if (!updated) {
      return res.status(404).json({ error: 'Habit not found' });
    }

    res.json(updated);
  } catch (err) {
    next(err);
  }
});

// DELETE /api/habits/:id - Delete habit and its progress data
router.delete('/:id', async (req, res, next) => {
  try {
    const { id } = req.params;

    const habit = await Habit.findByIdAndDelete(id);

    if (!habit) {
      return res.status(404).json({ error: 'Habit not found' });
    }

    await HabitProgress.deleteMany({ habitId: id });

    res.json({ message: 'Habit and its progress deleted' });
  } catch (err) {
    next(err);
  }
});

module.exports = router;



