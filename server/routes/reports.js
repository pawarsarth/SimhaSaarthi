const express = require('express');
const multer = require('multer');
const router = express.Router();

// Configure multer for file uploads
const upload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: 5 * 1024 * 1024, // 5MB limit
  },
  fileFilter: (req, file, cb) => {
    if (file.mimetype.startsWith('image/')) {
      cb(null, true);
    } else {
      cb(new Error('Only image files are allowed'), false);
    }
  }
});

// In-memory storage for reports (replace with database in production)
const reports = [
  {
    id: '1',
    title: 'trash reported',
    description: 'Trash accumulation near the main ghats area',
    category: 'sanitation',
    priority: 'high',
    status: 'reported',
    timestamp: new Date(Date.now() - 3600000),
    photos: [],
    location: 'Main Ghat Area',
    reportedBy: 'user123'
  }
];

// Get all reports
router.get('/', (req, res) => {
  const sortedReports = reports.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));
  res.json({
    success: true,
    reports: sortedReports
  });
});

// Submit a new report
router.post('/', upload.array('photos', 5), (req, res) => {
  try {
    const { title, description, category, location, priority } = req.body;

    if (!title || !description) {
      return res.status(400).json({
        success: false,
        message: 'Title and description are required'
      });
    }

    // Process uploaded photos (in production, save to cloud storage)
    const photos = req.files ? req.files.map(file => ({
      filename: file.originalname,
      mimetype: file.mimetype,
      size: file.size,
      data: file.buffer.toString('base64')
    })) : [];

    const newReport = {
      id: Date.now().toString(),
      title: title.trim(),
      description: description.trim(),
      category: category || 'general',
      location: location || 'Not specified',
      priority: priority || 'medium',
      status: 'reported',
      timestamp: new Date(),
      photos,
      reportedBy: 'current-user' // In production, get from auth token
    };

    reports.unshift(newReport);

    res.status(201).json({
      success: true,
      message: 'Report submitted successfully',
      data: newReport
    });
  } catch (error) {
    console.error('Report submission error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to submit report'
    });
  }
});

// Update report status (admin only)
router.patch('/:id/status', (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    const reportIndex = reports.findIndex(r => r.id === id);
    if (reportIndex === -1) {
      return res.status(404).json({
        success: false,
        message: 'Report not found'
      });
    }

    reports[reportIndex].status = status;
    reports[reportIndex].updatedAt = new Date();

    res.json({
      success: true,
      message: 'Report status updated',
      data: reports[reportIndex]
    });
  } catch (error) {
    console.error('Status update error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to update status'
    });
  }
});

module.exports = router;