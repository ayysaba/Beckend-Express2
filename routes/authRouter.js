const express = require('express');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const AuthUser = require('../models/AuthUser');
const { authenticateToken, JWT_SECRET } = require('../middleware/authMiddleware');

const router = express.Router();
const SALT_ROUNDS = 10;

function generateToken(user) {
  return jwt.sign(
    {
      userId: user._id,
      email: user.email,
      name: user.name
    },
    JWT_SECRET,
    { expiresIn: '24h' }
  );
}

// POST /api/auth/register - ახალი მომხმარებლის რეგისტრაცია
router.post('/register', async (req, res) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({
        error: 'სახელი, ელ-ფოსტა და პაროლი სავალდებულოა'
      });
    }

    if (String(password).length < 6) {
      return res.status(400).json({
        error: 'პაროლი უნდა შედგებოდეს მინიმუმ 6 სიმბოლოსგან'
      });
    }

    const normalizedEmail = String(email).toLowerCase().trim();
    const existingUser = await AuthUser.findOne({ email: normalizedEmail });

    if (existingUser) {
      return res.status(409).json({
        error: 'ამ ელ-ფოსტით მომხმარებელი უკვე რეგისტრირებულია'
      });
    }

    const hashedPassword = await bcrypt.hash(String(password), SALT_ROUNDS);

    const createdUser = await AuthUser.create({
      name: String(name).trim(),
      email: normalizedEmail,
      password: hashedPassword
    });

    const token = generateToken(createdUser);

    res.status(201).json({
      message: 'რეგისტრაცია წარმატებით დასრულდა',
      token,
      user: {
        id: createdUser._id,
        name: createdUser.name,
        email: createdUser.email
      }
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// POST /api/auth/login - არსებული მომხმარებლის ავტორიზაცია
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        error: 'ელ-ფოსტა და პაროლი სავალდებულოა'
      });
    }

    const normalizedEmail = String(email).toLowerCase().trim();
    const user = await AuthUser.findOne({ email: normalizedEmail });

    if (!user) {
      return res.status(401).json({
        error: 'არასწორი ელ-ფოსტა ან პაროლი'
      });
    }

    const isPasswordValid = await bcrypt.compare(String(password), user.password);

    if (!isPasswordValid) {
      return res.status(401).json({
        error: 'არასწორი ელ-ფოსტა ან პაროლი'
      });
    }

    const token = generateToken(user);

    res.json({
      message: 'ავტორიზაცია წარმატებით შესრულდა',
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email
      }
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// GET /api/auth/me - მიმდინარე ავტორიზებული მომხმარებლის მონაცემები
router.get('/me', authenticateToken, (req, res) => {
  res.json({ user: req.user });
});

module.exports = router;
