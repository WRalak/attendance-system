const Attendance = require('../models/Attendance');
const Student = require('../models/Student');

// Get students in class rep's assigned class
const getMyStudents = async (req, res) => {
  try {
    const students = await Student.find({ 
      class: req.user.classAssigned,
      isActive: true 
    }).sort({ firstName: 1 });

    res.json(students);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Mark attendance for a specific date
const markAttendance = async (req, res) => {
  try {
    const { attendanceData, date } = req.body; // attendanceData: [{ studentId, status }]
    
    const attendanceRecords = [];
    
    for (const record of attendanceData) {
      const student = await Student.findById(record.studentId);
      
      if (!student || student.class !== req.user.classAssigned) {
        continue; // Skip if student not found or not in class rep's class
      }

      // Update or create attendance record
      const attendance = await Attendance.findOneAndUpdate(
        { 
          student: record.studentId,
          date: new Date(date)
        },
        {
          status: record.status,
          markedBy: req.user._id,
          class: req.user.classAssigned
        },
        { 
          upsert: true, 
          new: true 
        }
      );

      attendanceRecords.push(attendance);
    }

    res.json({ 
      message: 'Attendance marked successfully', 
      records: attendanceRecords 
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Get attendance for a specific date
const getAttendanceByDate = async (req, res) => {
  try {
    const { date } = req.params;
    
    const attendance = await Attendance.find({
      date: new Date(date),
      class: req.user.classAssigned
    }).populate('student', 'studentId firstName lastName');

    res.json(attendance);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Get attendance history for class
const getAttendanceHistory = async (req, res) => {
  try {
    const { startDate, endDate } = req.query;
    
    const filter = {
      class: req.user.classAssigned
    };

    if (startDate && endDate) {
      filter.date = {
        $gte: new Date(startDate),
        $lte: new Date(endDate)
      };
    }

    const attendance = await Attendance.find(filter)
      .populate('student', 'studentId firstName lastName')
      .sort({ date: -1 });

    res.json(attendance);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

module.exports = {
  getMyStudents,
  markAttendance,
  getAttendanceByDate,
  getAttendanceHistory
};