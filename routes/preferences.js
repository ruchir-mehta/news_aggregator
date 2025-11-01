const express = require('express');
const User = require('../models/user');
const authenticateToken = require('../middleware/auth');
const { preferencesValidation, handleValidationErrors } = require('../utils/validation');

const router = express.Router();

// GET /api/preferences - Get user preferences
router.get('/', authenticateToken, (req, res) => {
  try {
    const user = User.findOne({ id: req.user.id });
    
    if (!user) {
      return res.status(404).json({
        error: 'User not found',
        message: 'User does not exist'
      });
    }

    res.json({
      message: 'Preferences retrieved successfully',
      preferences: user.preferences
    });
  } catch (error) {
    console.error('Get preferences error:', error);
    res.status(500).json({
      error: 'Internal server error',
      message: 'An error occurred while retrieving preferences'
    });
  }
});

// PUT /api/preferences - Update user preferences
router.put('/', authenticateToken, preferencesValidation, handleValidationErrors, (req, res) => {
  try {
    const { categories, languages, sources } = req.body;

    // Validate that at least one field is provided
    if (!categories && !languages && !sources) {
      return res.status(400).json({
        error: 'Validation failed',
        message: 'At least one preference field (categories, languages, sources) must be provided'
      });
    }

    const updatedPreferences = {};
    if (categories !== undefined) updatedPreferences.categories = categories;
    if (languages !== undefined) updatedPreferences.languages = languages;
    if (sources !== undefined) updatedPreferences.sources = sources;

    const user = User.updatePreferences(req.user.id, updatedPreferences);

    if (!user) {
      return res.status(404).json({
        error: 'User not found',
        message: 'User does not exist'
      });
    }

    res.json({
      message: 'Preferences updated successfully',
      preferences: user.preferences
    });
  } catch (error) {
    console.error('Update preferences error:', error);
    res.status(500).json({
      error: 'Internal server error',
      message: 'An error occurred while updating preferences'
    });
  }
});

module.exports = router;
