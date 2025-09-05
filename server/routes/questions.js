const express = require('express');
const router = express.Router();

// In-memory storage for questions (replace with database in production)
const questions = [
  {
    id: '1',
    question: 'tell me the event about mahakumbh',
    answer: 'The Maha Kumbh Mela is a sacred pilgrimage celebrated four times over a 12-year cycle. It is considered the world\'s largest peaceful gathering, drawing millions of pilgrims to bathe in sacred rivers for purification and spiritual liberation. Deeply embedded in Hindu mythology, this event rotates between four locations in India: Haridwar, Ujjain, Nashik, and Prayagraj, each situated by a holy river.',
    timestamp: new Date(Date.now() - 2000000),
    status: 'answered',
    priority: 'medium'
  },
  {
    id: '2', 
    question: 'give me description in short note above it',
    answer: 'The document provides a comprehensive overview of Mahakumbh 2025, detailing its spiritual significance, cultural attractions, key rituals, and the extensive arrangements made for infrastructure, medical facilities, security, transportation, sanitation, and digital services to accommodate millions of devotees.',
    timestamp: new Date(Date.now() - 1500000),
    status: 'answered',
    priority: 'low'
  }
];

// AI response templates for common questions
const responseTemplates = {
  timing: 'The main bathing dates for Simhastha 2028 are determined by astrological positions of the Sun, Moon, and Jupiter. Key dates will be announced closer to the event.',
  routes: 'Multiple routes are available to reach the Kumbh area. We recommend using designated pilgrimage routes with proper signage and facilities.',
  safety: 'Safety measures include 24/7 medical camps, security personnel, emergency helplines, and crowd management systems.',
  accommodation: 'Various accommodation options are available including dharamshalas, tented accommodations, and hotels. Advance booking is recommended.',
  food: 'Sanctified food (prasadam) is available at multiple locations. Ensure you eat from authorized vendors to maintain health and hygiene.',
  default: 'Thank you for your question about Simhastha 2028. Our team will provide you with accurate information shortly.'
};

// Get all questions
router.get('/', (req, res) => {
  const sortedQuestions = questions.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));
  res.json({
    success: true,
    questions: sortedQuestions
  });
});

// Ask a new question
router.post('/ask', (req, res) => {
  try {
    const { question } = req.body;

    if (!question || question.trim().length === 0) {
      return res.status(400).json({
        success: false,
        message: 'Question cannot be empty'
      });
    }

    // Simple AI response logic
    let answer = responseTemplates.default;
    const lowerQuestion = question.toLowerCase();

    if (lowerQuestion.includes('timing') || lowerQuestion.includes('date') || lowerQuestion.includes('when')) {
      answer = responseTemplates.timing;
    } else if (lowerQuestion.includes('route') || lowerQuestion.includes('path') || lowerQuestion.includes('way')) {
      answer = responseTemplates.routes;
    } else if (lowerQuestion.includes('safe') || lowerQuestion.includes('security')) {
      answer = responseTemplates.safety;
    } else if (lowerQuestion.includes('stay') || lowerQuestion.includes('accommodation') || lowerQuestion.includes('hotel')) {
      answer = responseTemplates.accommodation;
    } else if (lowerQuestion.includes('food') || lowerQuestion.includes('eat') || lowerQuestion.includes('prasad')) {
      answer = responseTemplates.food;
    } else if (lowerQuestion.includes('mahakumbh') || lowerQuestion.includes('kumbh')) {
      answer = 'The Maha Kumbh Mela is a sacred pilgrimage celebrated four times over a 12-year cycle, considered the world\'s largest peaceful gathering for spiritual purification.';
    }

    const newQuestion = {
      id: Date.now().toString(),
      question: question.trim(),
      answer,
      timestamp: new Date(),
      status: 'answered',
      priority: 'medium'
    };

    questions.unshift(newQuestion);

    res.json({
      success: true,
      message: 'Question submitted successfully',
      data: newQuestion
    });
  } catch (error) {
    console.error('Question submission error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to submit question'
    });
  }
});

module.exports = router;