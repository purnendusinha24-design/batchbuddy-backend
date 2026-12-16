const Attendance = require('../models/Attendance');
const Student = require('../models/Student');
const Batch = require('../models/Batch');
const sendNotification = require('../utils/notify');

exports.markAttendance = async (req, res) => {
  try {
    const { records } = req.body; // [{ studentId, status }]
    const { batchId } = req.params;

    const batch = await Batch.findById(batchId);
    if (!batch) return res.status(404).json({ message: 'Batch not found' });
    if (batch.teacher.toString() !== req.user.id)
      return res.status(403).json({ message: 'Not authorized for this batch' });

    const date = new Date();
    date.setHours(0, 0, 0, 0);

    const results = [];
    for (const { studentId, status } of records) {
      const student = await Student.findById(studentId);
      if (!student || student.batch.toString() !== batchId) continue;

      const record = await Attendance.findOneAndUpdate(
        { student: studentId, date },
        { status, markedBy: req.user.id, batch: batchId, institute: student.institute },
        { upsert: true, new: true }
      );
      results.push(record);

      if (status === 'absent' || status === 'late') {
        await sendNotification({
          to: student.parentPhone,
          email: student.parentEmail,
          studentName: student.name,
          status,
          batchName: batch.name,
        });
      }
    }

    res.json(results);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getByBatchAndDate = async (req, res) => {
  const { batchId, date } = req.query;
  const query = { batch: batchId };
  if (date) query.date = new Date(date);

  const records = await Attendance.find(query).populate('student', 'name rollNo');
  res.json(records);
};

exports.getStudentHistory = async (req, res) => {
  const records = await Attendance.find({ student: req.params.studentId })
    .sort({ date: -1 })
    .limit(30);
  res.json(records);
};

exports.getInstituteStats = async (req, res) => {
  const { instituteId, startDate, endDate } = req.query;
  const query = { institute: instituteId };
  if (startDate && endDate) {
    query.date = { $gte: new Date(startDate), $lte: new Date(endDate) };
  }

  const total = await Attendance.countDocuments(query);
  const present = await Attendance.countDocuments({ ...query, status: 'present' });
  const absent = await Attendance.countDocuments({ ...query, status: 'absent' });
  const late = await Attendance.countDocuments({ ...query, status: 'late' });

  res.json({ total, present, absent, late });
};
