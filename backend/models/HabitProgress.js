const mongoose = require('mongoose');

const HabitProgressSchema = new mongoose.Schema({
  habitId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Habit',
    required: true,
  },
  dayIndex: {
    type: Number,
    required: true,
    min: 0,
    max: 27, // 0–27 for 4 weeks
  },
  completed: {
    type: Boolean,
    required: true,
    default: false,
  },
});

// Ensure one record per habit per dayIndex
HabitProgressSchema.index({ habitId: 1, dayIndex: 1 }, { unique: true });

module.exports = mongoose.model('HabitProgress', HabitProgressSchema);



