const express = require('express');
const router = express.Router();
const {
  markAttendance,
  getByBatchAndDate,
  getStudentHistory,
  getInstituteStats,
} = require('../controllers/attendanceController');
const { protect } = require('../middleware/auth');

router.use(protect);
router.post('/batch/:batchId/mark', markAttendance);
router.get('/batch', getByBatchAndDate);
router.get('/student/:studentId/history', getStudentHistory);
router.get('/stats', getInstituteStats);

module.exports = router;
