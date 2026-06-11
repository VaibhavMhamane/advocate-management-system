const express = require('express');
const { protect } = require('../middleware/authMiddleware');
const { getAll, getOne, create, update, remove } = require('../controllers/appointmentController');

const router = express.Router();
router.use(protect);
router.get('/', getAll);
router.get('/:id', getOne);
router.post('/', create);
router.put('/:id', update);
router.delete('/:id', remove);

module.exports = router;
