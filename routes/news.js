const express = require('express');
const axios = require('axios');
const User = require('../models/user');
const authenticateToken = require('../middleware/auth');

const router = express.Router();

// GET /api/news - Fetch news articles based on user preferences
router.get('/', authenticateToken, async (req, res) => {
  try {
    const user = User.findOne({ id: req.user.id });
    
    if (!user) {
      return res.status(404).json({
        error: 'User not found',
        message: 'User does not exist'
      });
    }

    const { categories, languages, sources } = user.preferences;
    const apiKey = process.env.NEWS_API_KEY;

    if (!apiKey) {
      return res.status(500).json({
        error: 'Configuration error',
        message: 'News API key is not configured'
      });
    }

    // Build query parameters based on user preferences
    const queryParams = {
      apiKey: apiKey,
      pageSize: 20,
      sortBy: 'publishedAt'
    };

    // If user has categories, use the first one; otherwise default to 'general'
    if (categories && categories.length > 0) {
      queryParams.category = categories[0];
    } else {
      queryParams.category = 'general';
    }

    // If user has languages, use the first one; otherwise default to 'en'
    if (languages && languages.length > 0) {
      queryParams.language = languages[0];
    } else {
      queryParams.language = 'en';
    }

    // If user has sources, add them
    if (sources && sources.length > 0) {
      queryParams.sources = sources.join(',');
    }

    // If user has specific keywords, add q parameter
    if (req.query.q) {
      queryParams.q = req.query.q;
    }

    // Make request to NewsAPI
    const newsApiUrl = 'https://newsapi.org/v2/top-headlines';
    
    const response = await axios.get(newsApiUrl, {
      params: queryParams,
      timeout: 10000 // 10 second timeout
    });

    if (response.data.status === 'ok') {
      res.json({
        message: 'News articles retrieved successfully',
        articles: response.data.articles,
        totalResults: response.data.totalResults
      });
    } else {
      res.status(500).json({
        error: 'News API error',
        message: response.data.message || 'Failed to fetch news articles'
      });
    }
  } catch (error) {
    console.error('News fetching error:', error);
    
    // Handle different types of errors
    if (error.response) {
      // API responded with error status
      if (error.response.status === 401) {
        return res.status(401).json({
          error: 'Authentication failed',
          message: 'Invalid News API key'
        });
      }
      if (error.response.status === 429) {
        return res.status(429).json({
          error: 'Rate limit exceeded',
          message: 'Too many requests to News API. Please try again later.'
        });
      }
      return res.status(error.response.status || 500).json({
        error: 'News API error',
        message: error.response.data?.message || 'Failed to fetch news articles'
      });
    } else if (error.request) {
      // Request was made but no response received
      return res.status(503).json({
        error: 'Service unavailable',
        message: 'News API is currently unavailable. Please try again later.'
      });
    } else {
      // Error in setting up the request
      return res.status(500).json({
        error: 'Internal server error',
        message: 'An error occurred while fetching news articles'
      });
    }
  }
});

module.exports = router;
