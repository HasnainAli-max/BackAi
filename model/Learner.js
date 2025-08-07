// models/Learner.js
import mongoose from 'mongoose';

const learnerSchema = new mongoose.Schema({
  fullName: { type: String, required: true },
  coursesEnrolled: { type: Number, default: 0 },
  completionPercentage: { type: Number, default: 0 }, // %
  currentCourses: { type: [String], default: [] }, // Array of course names
  lastActiveDate: { type: Date, default: Date.now },
  totalHoursSpent: { type: Number, default: 0 }, // in hours
  averageQuizScore: { type: Number, default: 0 }, // out of 100
  pastLPs: { type: [String], default: [] }, // Array of learning paths
});

export default mongoose.model('Learner', learnerSchema);
