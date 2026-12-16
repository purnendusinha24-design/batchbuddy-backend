const Institute = require('../models/Institute');
const User = require('../models/User');

exports.create = async (req, res) => {
  try {
    const { name, slug, phone, email, address } = req.body;

    let institute = await Institute.findOne({ slug });
    if (institute) return res.status(400).json({ message: 'Institute slug already exists' });

    institute = await Institute.create({ name, slug, phone, email, address, owner: req.user.id });

    await User.findByIdAndUpdate(req.user.id, { institute: institute._id });

    res.status(201).json(institute);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getMine = async (req, res) => {
  const institutes = await Institute.find({ owner: req.user.id });
  res.json(institutes);
};

exports.getById = async (req, res) => {
  const institute = await Institute.findById(req.params.id);
  if (!institute) return res.status(404).json({ message: 'Institute not found' });
  res.json(institute);
};

exports.update = async (req, res) => {
  const institute = await Institute.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  });
  if (!institute) return res.status(404).json({ message: 'Institute not found' });
  res.json(institute);
};
