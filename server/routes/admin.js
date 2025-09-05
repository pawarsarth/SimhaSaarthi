const express = require('express');
const router = express.Router();

// Mock data for admin dashboard
const adminStats = {
  totalUsers: 15420,
  totalQuestions: 2847,
  totalReports: 156,
  activeUpdates: 12,
  pendingReports: 8,
  resolvedReports: 148
};

// Get admin dashboard statistics
router.get('/stats', (req, res) => {
  res.json({
    success: true,
    stats: adminStats
  });
});

// Get system health status
router.get('/health', (req, res) => {
  const healthStatus = {
    apiStatus: 'healthy',
    databaseStatus: 'healthy',
    cacheStatus: 'healthy',
    lastUpdated: new Date(),
    uptime: process.uptime(),
    memoryUsage: process.memoryUsage()
  };

  res.json({
    success: true,
    health: healthStatus
  });
});

module.exports = router;