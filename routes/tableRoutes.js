// routes/learnerRoutes.js
import express from 'express';
import { getAllLearners, getAllReports, getAllTrainingFeedbacks  } from '../controllers/tableController.js';

const router = express.Router();

router.get('/employee', getAllLearners); // GET /api/learners
router.get('/feedback', getAllTrainingFeedbacks);
router.get('/reports', getAllReports);



export default router;
