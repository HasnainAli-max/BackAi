// controllers/learnerController.js
// import Learner from '../models/Learner.js';
import Learner from "../model/Learner.js";

export const getAllLearners = async (req, res) => {
  try {
    const learners = await Learner.find().sort({ lastActiveDate: -1 }); // newest first
    res.status(200).json(learners);
  } catch (error) {
    console.error('❌ Error fetching learners:', error);
    res.status(500).json({ message: 'Server error' });
  }
};



// controllers/trainingFeedbackController.js
// import TrainingFeedback from '../models/TrainingFeedback.js';
import TraningFeedback from "../model/TraningFeedback.js";

export const getAllTrainingFeedbacks = async (req, res) => {
  try {
    const feedbacks = await TraningFeedback.find();
    res.status(200).json(feedbacks);
  } catch (error) {
    res.status(500).json({ message: 'Server Error', error });
  }
};




// In the feedback controller (e.g., feedbackController.js)

// Method to get a single feedback by ID
// export const getFeedbackById = async (req, res) => {
//   const { id } = req.params; // Extract the id from the URL params

//   try {
//     const feedback = await TraningFeedback.findById(id); // Find the feedback by ID

//     if (!feedback) {
//       return res.status(404).json({ message: 'Feedback not found' }); // If feedback not found
//     }

//     res.status(200).json(feedback); // Return the found feedback
//   } catch (error) {
//     res.status(500).json({ message: 'Server Error', error }); // Handle errors
//   }
// };





// controllers/reportController.js
import Report from '../model/Report.js';

export const getAllReports = async (req, res) => {
  try {
    const reports = await Report.find().sort({ dateGenerated: -1 });
    res.json(reports);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch reports' });
  }
};


