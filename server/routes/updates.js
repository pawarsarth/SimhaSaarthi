const express = require('express');
const router = express.Router();

// In-memory storage for live updates (replace with database in production)
const liveUpdates = [
  {
    id: '1',
    title: 'Main bathing ghat crowd level: Moderate',
    description: '2 mins ago • crowd',
    category: 'crowd',
    priority: 'medium',
    timestamp: new Date(Date.now() - 120000),
    isLive: true
  },
  {
    id: '2',
    title: 'Medical camp operational at Gate 3',
    description: '15 min ago • medical',
    category: 'medical',
    priority: 'high',
    timestamp: new Date(Date.now() - 900000),
    isLive: true
  },
  {
    id: '3',
    title: 'Parking Area B is 80% full',
    description: '30 min ago • parking',
    category: 'parking',
    priority: 'medium',
    timestamp: new Date(Date.now() - 1800000),
    isLive: true
  },
  {
    id: '4',
    title: 'Evening Aarti starts at 6:30 PM today',
    description: '1 hr ago • event',
    category: 'event',
    priority: 'low',
    timestamp: new Date(Date.now() - 3600000),
    isLive: true
  }
];

// Get all live updates
router.get('/', (req, res) => {
  const { category, isLive } = req.query;
  
  let filteredUpdates = [...liveUpdates];
  
  if (category) {
    filteredUpdates = filteredUpdates.filter(u => u.category === category);
  }
  
  if (isLive === 'true') {
    filteredUpdates = filteredUpdates.filter(u => u.isLive === true);
  }
  
  const sortedUpdates = filteredUpdates.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));
  
  res.json({
    success: true,
    updates: sortedUpdates
  });
});

// Add new live update (admin only)
router.post('/', (req, res) => {
  try {
    const { title, description, category, priority } = req.body;

    if (!title) {
      return res.status(400).json({
        success: false,
        message: 'Title is required'
      });
    }

    const newUpdate = {
      id: Date.now().toString(),
      title: title.trim(),
      description: description || '',
      category: category || 'general',
      priority: priority || 'medium',
      timestamp: new Date(),
      isLive: true
    };

    liveUpdates.unshift(newUpdate);

    res.status(201).json({
      success: true,
      message: 'Live update added successfully',
      data: newUpdate
    });
  } catch (error) {
    console.error('Update creation error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to add update'
    });
  }
});

// Toggle update live status
router.patch('/:id/toggle-live', (req, res) => {
  try {
    const { id } = req.params;
    const updateIndex = liveUpdates.findIndex(u => u.id === id);
    
    if (updateIndex === -1) {
      return res.status(404).json({
        success: false,
        message: 'Update not found'
      });
    }

    liveUpdates[updateIndex].isLive = !liveUpdates[updateIndex].isLive;

    res.json({
      success: true,
      message: 'Update status toggled',
      data: liveUpdates[updateIndex]
    });
  } catch (error) {
    console.error('Toggle update error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to toggle update status'
    });
  }
});

module.exports = router;