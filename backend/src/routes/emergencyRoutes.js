const express = require('express');
const router = express.Router();
const {
  createComplaint,
  getAllComplaints,
  getComplaintById,
} = require('../controllers/emergencyController');

router.post('/create', createComplaint);
router.get('/all', getAllComplaints);
router.get('/:id', getComplaintById);

module.exports = router;
