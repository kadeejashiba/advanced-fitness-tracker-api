const express = require('express');
const router = express.Router();
const Workout = require('../models/Workout');
const authMiddleware = require('../middlewares/auth');  
const mongoose = require('mongoose');

// Apply authentication middleware to all routes in this router
router.use(authMiddleware);
// Create a new workout
router.post('/', async (req, res) => {
  try {
    const { userId } = req.user;
    const { type, duration, date } = req.body;  
    const workout = new Workout({
      userId: mongoose.Types.ObjectId(userId),
      type, 
        duration,   
        date
    });     
    await workout.save();
    res.status(201).json(workout);
  } catch (err) {
    res.status(500).json({ error: 'Failed to create workout.' });
  }
});     
// Get all workouts for the authenticated user
router.get('/', async (req, res) => {
  try {     
    const { userId } = req.user;
    const workouts = await Workout.find({ userId: mongoose.Types.ObjectId(userId) });
    res.json(workouts);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch workouts.' });
  } 
}); 
// Update a workout by ID   
router.put('/:id', async (req, res) => {
  try {
    const { userId } = req.user;    
    const { id } = req.params;
    const { type, duration, date } = req.body;
    const workout = await Workout.findOneAndUpdate(
      { _id: id, userId: mongoose.Types.ObjectId(userId) },
      { type, duration, date }, 
        { new: true }   
    );
    if (!workout) {
      return res.status(404).json({ error: 'Workout not found.' });
    }
    res.json(workout);
  } catch (err) {
    res.status(500).json({ error: 'Failed to update workout.' });
  }
}); 
// Delete a workout by ID   
router.delete('/:id', async (req, res) => {
  try {
    const { userId } = req.user;        
    const { id } = req.params;
    const workout = await Workout.findOneAndDelete({ _id: id, userId: mongoose.Types.ObjectId(userId) });
    if (!workout) {
      return res.status(404).json({ error: 'Workout not found.' });
    }   
    res.json({ message: 'Workout deleted successfully.' });
  } catch (err) {
    res.status(500).json({ error: 'Failed to delete workout.' });
  }     
});
module.exports = router;    