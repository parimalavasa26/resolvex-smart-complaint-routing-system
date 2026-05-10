const express = require('express');
const router = express.Router();

// ─── Health Check ─────────────────────────────────────────────────────────────
router.get('/health', (req, res) => {
  res.status(200).json({
    success: true,
    status: 'OK',
    message: '🚀 ResolveX API is healthy',
    timestamp: new Date().toISOString(),
    version: '1.0.0',
    environment: process.env.NODE_ENV || 'development',
  });
});

// ─── API Info ─────────────────────────────────────────────────────────────────
router.get('/', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'Welcome to the ResolveX API',
    endpoints: {
      health: 'GET /api/health',
      liveIncidents: 'GET /api/incidents/live',
      history: 'GET /api/incidents/history',
    },
  });
});

const { getActiveEmergencies } = require('../services/emergencyManager');

router.get('/incidents/live', (req, res) => {
  res.status(200).json({
    success: true,
    data: getActiveEmergencies()
  });
});

router.get('/incidents/history', (req, res) => {
  res.status(200).json({
    success: true,
    data: getActiveEmergencies()
  });
});

module.exports = router;
