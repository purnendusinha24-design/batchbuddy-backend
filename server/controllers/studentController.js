const Student = require('../models/Student');
const Batch = require('../models/Batch');
const Institute = require('../models/Institute');

exports.create = async (req, res) => {
  try {
    const { name, rollNo, phone, email, parentName, parentPhone, parentEmail, batch } = req.body;

    const b = await Batch.findById(batch);
    if (!b) return res.status(404).json({ message: 'Batch not found' });
    if (b.teacher.toString() !== req.user.id)
      return res.status(403).json({ message: 'Not authorized for this batch' });

    const student = await Student.create({
      name,
      rollNo,
      phone,
      email,
      parentName,
      parentPhone,
      parentEmail,
      batch,
      institute: b.institute,
    });

    res.status(201).json(student);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getByBatch = async (req, res) => {
  const students = await Student.find({ batch: req.params.batch, active: true }).sort({ name: 1 });
  res.json(students);
};

exports.getById = async (req, res) => {
  const student = await Student.findById(req.params.id);
  if (!student) return res.status(404).json({ message: 'Student not found' });
  res.json(student);
};

exports.update = async (req, res) => {
  const student = await Student.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  });
  if (!student) return res.status(404).json({ message: 'Student not found' });
  res.json(student);
};

exports.remove = async (req, res) => {
  const student = await Student.findByIdAndUpdate(req.params.id, { active: false });
  if (!student) return res.status(404).json({ message: 'Student not found' });
  res.json({ message: 'Student deactivated' });
};
