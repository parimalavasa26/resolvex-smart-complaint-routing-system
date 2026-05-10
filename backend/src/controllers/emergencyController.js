const EmergencyComplaint = require('../models/EmergencyComplaint');

// @desc    Create new emergency complaint
// @route   POST /api/emergency/create
// @access  Public (or Private depending on requirements, prompt says "after login")
exports.createComplaint = async (req, res) => {
  try {
    const {
      userId,
      complaintType,
      description,
      category,
      urgency,
      imageUrl,
      voiceText,
      location,
      latitude,
      longitude,
    } = req.body;

    const complaint = await EmergencyComplaint.create({
      userId,
      complaintType,
      description,
      category,
      urgency,
      imageUrl,
      voiceText,
      location,
      latitude,
      longitude,
    });

    res.status(201).json({
      success: true,
      data: complaint,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get all emergency complaints
// @route   GET /api/emergency/all
// @access  Public/Admin
exports.getAllComplaints = async (req, res) => {
  try {
    const complaints = await EmergencyComplaint.find().sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: complaints.length,
      data: complaints,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get single emergency complaint
// @route   GET /api/emergency/:id
// @access  Public/Admin
exports.getComplaintById = async (req, res) => {
  try {
    const complaint = await EmergencyComplaint.findById(req.params.id);

    if (!complaint) {
      return res.status(404).json({ success: false, message: 'Complaint not found' });
    }

    res.status(200).json({
      success: true,
      data: complaint,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
