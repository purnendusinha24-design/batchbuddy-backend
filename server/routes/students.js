const express = require('express');
const router = express.Router();
const {
  create,
  getByBatch,
  getById,
  update,
  remove,
} = require('../controllers/studentController');
const { protect } = require('../middleware/auth');

router.use(protect);
router.post('/', create);
router.get('/batch/:batch', getByBatch);
router.get('/:id', getById);
router.put('/:id', update);
router.delete('/:id', remove);

module.exports = router;
