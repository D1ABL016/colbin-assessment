const express = require('express');
const jwt = require('jsonwebtoken');
const { body, validationResult } = require('express-validator');
const User = require('../models/User');
const { authenticateToken } = require('../middleware/auth');

const router = express.Router();

// Register endpoint
router.post('/register', [
  body('email').isEmail().normalizeEmail().withMessage('Valid email is required'),
  body('password').isLength({ min: 6 }).withMessage('Password must be at least 6 characters long'),
  body('firstName').notEmpty().trim().withMessage('First name is required'),
  body('lastName').notEmpty().trim().withMessage('Last name is required'),
  body('phone').optional().isMobilePhone().withMessage('Valid phone number required'),
  body('location').optional().trim(),
  body('bio').optional().trim(),
  body('skills').optional().isArray().withMessage('Skills must be an array'),
  body('experienceYears').optional().isInt({ min: 0 }).withMessage('Experience years must be a non-negative integer'),
  body('currentPosition').optional().trim(),
  body('company').optional().trim(),
  body('linkedinUrl').optional().isURL().withMessage('Valid LinkedIn URL required'),
  body('githubUrl').optional().isURL().withMessage('Valid GitHub URL required'),
  body('portfolioUrl').optional().isURL().withMessage('Valid portfolio URL required')
], async (req, res) => {
  try {
    // Check validation errors
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        error: 'Validation failed',
        details: errors.array()
      });
    }

    const {
      email,
      password,
      firstName,
      lastName,
      phone,
      location,
      bio,
      skills,
      experienceYears,
      currentPosition,
      company,
      linkedinUrl,
      githubUrl,
      portfolioUrl
    } = req.body;

    // Check if user already exists
    const existingUser = await User.findByEmail(email);
    if (existingUser) {
      return res.status(409).json({ error: 'User with this email already exists' });
    }

    // Create new user
    const newUser = await User.create({
      email,
      password,
      firstName,
      lastName,
      phone,
      location,
      bio,
      skills,
      experienceYears,
      currentPosition,
      company,
      linkedinUrl,
      githubUrl,
      portfolioUrl
    });

    // Generate JWT token
    const token = jwt.sign(
      { userId: newUser.id, email: newUser.email },
      process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_EXPIRES_IN }
    );

    res.status(201).json({
      message: 'User registered successfully',
      token,
      user: {
        id: newUser.id,
        email: newUser.email,
        firstName: newUser.first_name,
        lastName: newUser.last_name
      }
    });

  } catch (error) {
    console.error('Registration error:', error);
    res.status(500).json({ error: 'Internal server error during registration' });
  }
});

// Login endpoint
router.post('/login', [
  body('email').isEmail().normalizeEmail().withMessage('Valid email is required'),
  body('password').notEmpty().withMessage('Password is required')
], async (req, res) => {
  try {
    // Check validation errors
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        error: 'Validation failed',
        details: errors.array()
      });
    }

    const { email, password } = req.body;

    // Find user by email
    const user = await User.findByEmail(email);
    if (!user) {
      return res.status(401).json({ error: 'Invalid email or password' });
    }

    // Verify password
    const isPasswordValid = await User.verifyPassword(password, user.password_hash);
    if (!isPasswordValid) {
      return res.status(401).json({ error: 'Invalid email or password' });
    }

    // Check if user is active
    if (!user.is_active) {
      return res.status(401).json({ error: 'Account is deactivated' });
    }

    // Generate JWT token
    const token = jwt.sign(
      { userId: user.id, email: user.email },
      process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_EXPIRES_IN }
    );

    res.json({
      message: 'Login successful',
      token,
      user: {
        id: user.id,
        email: user.email,
        firstName: user.first_name,
        lastName: user.last_name
      }
    });

  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ error: 'Internal server error during login' });
  }
});

// Get current user profile (protected route)
router.get('/profile', authenticateToken, async (req, res) => {
  try {
    const user = await User.findById(req.user.id);
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    res.json({
      user: {
        id: user.id,
        email: user.email,
        firstName: user.first_name,
        lastName: user.last_name,
        phone: user.phone,
        location: user.location,
        bio: user.bio,
        skills: user.skills,
        experienceYears: user.experience_years,
        currentPosition: user.current_position,
        company: user.company,
        linkedinUrl: user.linkedin_url,
        githubUrl: user.github_url,
        portfolioUrl: user.portfolio_url,
        createdAt: user.created_at,
        updatedAt: user.updated_at
      }
    });

  } catch (error) {
    console.error('Profile fetch error:', error);
    res.status(500).json({ error: 'Internal server error while fetching profile' });
  }
});

// Update user profile (protected route)
router.put('/profile', authenticateToken, [
  body('firstName').optional().notEmpty().trim().withMessage('First name cannot be empty'),
  body('lastName').optional().notEmpty().trim().withMessage('Last name cannot be empty'),
  body('phone').optional().isMobilePhone().withMessage('Valid phone number required'),
  body('location').optional().trim(),
  body('bio').optional().trim(),
  body('skills').optional().isArray().withMessage('Skills must be an array'),
  body('experienceYears').optional().isInt({ min: 0 }).withMessage('Experience years must be a non-negative integer'),
  body('currentPosition').optional().trim(),
  body('company').optional().trim(),
  body('linkedinUrl').optional().isURL().withMessage('Valid LinkedIn URL required'),
  body('githubUrl').optional().isURL().withMessage('Valid GitHub URL required'),
  body('portfolioUrl').optional().isURL().withMessage('Valid portfolio URL required')
], async (req, res) => {
  try {
    // Check validation errors
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        error: 'Validation failed',
        details: errors.array()
      });
    }

    const {
      firstName,
      lastName,
      phone,
      location,
      bio,
      skills,
      experienceYears,
      currentPosition,
      company,
      linkedinUrl,
      githubUrl,
      portfolioUrl
    } = req.body;

    const updatedUser = await User.updateProfile(req.user.id, {
      firstName,
      lastName,
      phone,
      location,
      bio,
      skills,
      experienceYears,
      currentPosition,
      company,
      linkedinUrl,
      githubUrl,
      portfolioUrl
    });

    if (!updatedUser) {
      return res.status(404).json({ error: 'User not found' });
    }

    res.json({
      message: 'Profile updated successfully',
      user: {
        id: updatedUser.id,
        email: updatedUser.email,
        firstName: updatedUser.first_name,
        lastName: updatedUser.last_name,
        phone: updatedUser.phone,
        location: updatedUser.location,
        bio: updatedUser.bio,
        skills: updatedUser.skills,
        experienceYears: updatedUser.experience_years,
        currentPosition: updatedUser.current_position,
        company: updatedUser.company,
        linkedinUrl: updatedUser.linkedin_url,
        githubUrl: updatedUser.github_url,
        portfolioUrl: updatedUser.portfolio_url,
        updatedAt: updatedUser.updated_at
      }
    });

  } catch (error) {
    console.error('Profile update error:', error);
    res.status(500).json({ error: 'Internal server error while updating profile' });
  }
});

module.exports = router;
