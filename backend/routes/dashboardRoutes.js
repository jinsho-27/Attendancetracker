const express = require('express');
const { getDashboardMetrics } = require('../controller/dashboardController');
const router = express.Router();

router.get('/', getDashboardMetrics);

module.exports = router;
