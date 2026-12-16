const express = require('express');
const router = express.Router();
const {
  create,
  getMine,
  getById,
  update,
} = require('../controllers/instituteController');
const { protect } = require('../middleware/auth');

router.use(protect);
router.post('/', create);
router.get('/mine', getMine);
router.get('/:id', getById);
router.put('/:id', update);

module.exports = router;
