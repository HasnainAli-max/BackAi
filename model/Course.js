import mongoose from 'mongoose';

const courseSchema = new mongoose.Schema({
  title: { type: String, required: true },

  // 1. Team Member Statistics
  teamMemberStatistics: {
    type: {
      type: String,
      enum: ['Started', 'Completed'],
      required: true
    }
  },

  // 2. Average Quiz Pass/Fail Rate
  averageQuizPassFailRate: {
    type: String,
    enum: ['Pass', 'Fail'],
    required: true
  },

  // 3. Learner Status
  learner: {
    type: String,
    enum: ['Active Learner', 'Inactive Learner'],
    required: true
  },

  // 4. Average Completed Courses (Mon–Sun)
  averageCompletedCourses: [
    {
      day: {
        type: String,
        enum: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
        required: true
      },
      courseContentCompleted: {
        type: Number,
        min: 0,
        max: 100,
        required: true
      },
      progressOverTime: {
        type: Number,
        min: 0,
        max: 100,
        required: true
      }
    }
  ],

  // 5. Time, Frequency & Focus (Mon–Sun)
  timeFrequencyFocus: [
    {
      day: {
        type: String,
        enum: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
        required: true
      },
      showPerLearner: {
        type: Number,
        min: 0,
        required: true
      },
      showPerTeam: {
        type: Number,
        min: 0,
        default: 0
      },
      showBoth: {
        type: Number,
        min: 0,
        default: 0
      }
    }
  ],

  // 6. Team Members Completed
  teamMembersCompleted: {
    completionRate: {
      type: Number,
      min: 0,
      max: 100,
      required: true
    }
  },

  // 7. Completion % on Course
  completionPercentage: {
    type: Number,
    min: 0,
    max: 100,
    required: true
  },

  // 8. Average Quiz Score
  averageQuizScore: {
    type: Number,
    min: 0,
    max: 100,
    required: true
  }
});

export default mongoose.model('Course', courseSchema);
