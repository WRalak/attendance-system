const express = require('express');
const router = express.Router();
const { auth, adminAuth } = require('../middleware/auth');
const {
  admitStudent,
  getAllStudents,
  updateStudent,
  deactivateStudent
} = require('../controllers/adminController');

router.use(auth, adminAuth); // All routes require admin authentication

router.post('/students', admitStudent);
router.get('/students', getAllStudents);
router.put('/students/:id', updateStudent);
router.patch('/students/:id/deactivate', deactivateStudent);

module.exports = router;