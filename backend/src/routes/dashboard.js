const express = require('express');
const { protect } = require('../middleware/authMiddleware');
const { getStats, getTodos, getCalendarEvents, getRecentActivities } = require('../controllers/dashboardController');

const router = express.Router();
router.use(protect);
router.get('/stats', getStats);
router.get('/todos', getTodos);
router.get('/calendar', getCalendarEvents);
router.get('/recent', getRecentActivities);

module.exports = router;
