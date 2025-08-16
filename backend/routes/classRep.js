const express = require('express');
const router = express.Router();
const { auth, classRepAuth } = require('../middleware/auth');
const {
  getMyStudents,
  markAttendance,
  getAttendanceByDate,
  getAttendanceHistory
} = require('../controllers/classRepController');

router.use(auth, classRepAuth); // All routes require class rep authentication

router.get('/students', getMyStudents);
router.post('/attendance', markAttendance);
router.get('/attendance/:date', getAttendanceByDate);
router.get('/attendance-history', getAttendanceHistory);

module.exports = router;