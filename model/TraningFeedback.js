// models/TrainingFeedback.js
import mongoose from 'mongoose';

const trainingFeedbackSchema = new mongoose.Schema({
  trainingName: { type: String, required: true },
  participants: { type: Number, required: true },
  feedbackCount: { type: Number, required: true },
  averageStarRating: { type: Number, required: true },
  allFeedbacks: { type: [String], default: [] },
});

export default mongoose.model('TrainingFeedback', trainingFeedbackSchema);
