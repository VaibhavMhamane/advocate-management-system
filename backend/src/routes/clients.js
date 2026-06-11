const express = require('express');
const { protect, adminOnly } = require('../middleware/authMiddleware');
const { getAll, getOne, create, update, remove } = require('../controllers/clientController');

const router = express.Router();
router.use(protect);
router.get('/', getAll);
router.get('/:id', getOne);
router.post('/', create);
router.put('/:id', update);
router.delete('/:id', adminOnly, remove);

module.exports = router;
