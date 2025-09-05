const express = require('express');
const router = express.Router();

// In-memory storage for guidelines (replace with database in production)
const guidelines = [
  {
    id: '1',
    title: 'Bathing Guidelines',
    category: 'spiritual',
    content: 'Follow proper rituals and timings for holy bath. Respect the sanctity of the rivers and maintain cleanliness.',
    priority: 'high',
    createdAt: new Date(Date.now() - 86400000),
    updatedAt: new Date(Date.now() - 86400000)
  },
  {
    id: '2',
    title: 'Safety Precautions',
    category: 'safety',
    content: 'Stay alert in crowded areas. Follow designated routes. Contact emergency services when needed.',
    priority: 'high',
    createdAt: new Date(Date.now() - 172800000),
    updatedAt: new Date(Date.now() - 172800000)
  },
  {
    id: '3',
    title: 'Accommodation Rules',
    category: 'accommodation',
    content: 'Book accommodation in advance. Follow check-in and check-out procedures. Maintain cleanliness.',
    priority: 'medium',
    createdAt: new Date(Date.now() - 259200000),
    updatedAt: new Date(Date.now() - 259200000)
  },
  {
    id: '4',
    title: 'Food and Health Guidelines',
    category: 'health',
    content: 'Eat from authorized vendors only. Carry prescribed medications. Stay hydrated and maintain hygiene.',
    priority: 'high',
    createdAt: new Date(Date.now() - 345600000),
    updatedAt: new Date(Date.now() - 345600000)
  }
];

// Get all guidelines
router.get('/', (req, res) => {
  const { category, priority } = req.query;
  
  let filteredGuidelines = [...guidelines];
  
  if (category) {
    filteredGuidelines = filteredGuidelines.filter(g => g.category === category);
  }
  
  if (priority) {
    filteredGuidelines = filteredGuidelines.filter(g => g.priority === priority);
  }
  
  const sortedGuidelines = filteredGuidelines.sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt));
  
  res.json({
    success: true,
    guidelines: sortedGuidelines
  });
});

// Get guideline by ID
router.get('/:id', (req, res) => {
  const { id } = req.params;
  const guideline = guidelines.find(g => g.id === id);
  
  if (!guideline) {
    return res.status(404).json({
      success: false,
      message: 'Guideline not found'
    });
  }
  
  res.json({
    success: true,
    guideline
  });
});

// Get guideline categories
router.get('/categories/list', (req, res) => {
  const categories = [...new Set(guidelines.map(g => g.category))];
  res.json({
    success: true,
    categories
  });
});

module.exports = router;