import express from 'express';
import { getAllUsers, getAverageCompletedCoursesStats, getAverageQuizScoreStats, getCompletionPercentageStats, getLearnerStats, getQuizPassFailStats, getTeamMembersCompletedStats, getTeamMemberStatistics, getTimeFrequencyFocusStats } from '../controllers/userController.js';
import { protectAdmin } from '../Middleware/authMiddleware.js';

const router = express.Router();

router.get('/all', protectAdmin, getAllUsers);
router.get('/team-stats',protectAdmin, getTeamMemberStatistics);
router.get('/quiz-stats',protectAdmin, getQuizPassFailStats);
router.get('/learner-stats',protectAdmin, getLearnerStats);
router.get('/average-completed-courses',protectAdmin, getAverageCompletedCoursesStats);
router.get('/time-frequency-focus',protectAdmin, getTimeFrequencyFocusStats);
router.get('/team-members-completed',protectAdmin, getTeamMembersCompletedStats);
router.get('/completion-percentage',protectAdmin, getCompletionPercentageStats);
router.get('/average-quiz-score',protectAdmin, getAverageQuizScoreStats);









export default router;
