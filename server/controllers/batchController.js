const Batch = require('../models/Batch');
const Institute = require('../models/Institute');

exports.create = async (req, res) => {
  try {
    const { name, time, days } = req.body;

    const institute = await Institute.findOne({
      _id: req.body.institute,
      owner: req.user.id,
    });
    if (!institute)
      return res.status(403).json({ message: 'Not authorized for this institute' });

    const batch = await Batch.create({
      name,
      institute: req.body.institute,
      teacher: req.user.id,
      time,
      days,
    });

    res.status(201).json(batch);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getMyBatches = async (req, res) => {
  const batches = await Batch.find({ teacher: req.user.id })
    .populate('institute')
    .populate('students');
  res.json(batches);
};

exports.getById = async (req, res) => {
  const batch = await Batch.findById(req.params.id)
    .populate('institute')
    .populate('students');
  if (!batch) return res.status(404).json({ message: 'Batch not found' });
  res.json(batch);
};

exports.update = async (req, res) => {
  const batch = await Batch.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  });
  if (!batch) return res.status(404).json({ message: 'Batch not found' });
  res.json(batch);
};

exports.remove = async (req, res) => {
  const batch = await Batch.findByIdAndDelete(req.params.id);
  if (!batch) return res.status(404).json({ message: 'Batch not found' });
  res.json({ message: 'Batch deleted' });
};
