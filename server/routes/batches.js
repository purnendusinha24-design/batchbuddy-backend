const express = require('express');
const router = express.Router();
const {
  create,
  getMyBatches,
  getById,
  update,
  remove,
} = require('../controllers/batchController');
const { protect } = require('../middleware/auth');

router.use(protect);
router.post('/', create);
router.get('/mine', getMyBatches);
router.get('/:id', getById);
router.put('/:id', update);
router.delete('/:id', remove);

module.exports = router;
