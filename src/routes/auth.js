const express = require('express');
const router = express.Router();
const { signup, login, profile } = require('../controllers/authController');
const { verifyServerJwt } = require('../middleware/authMiddleware');

router.post('/signup', signup);
router.post('/login', login);
router.get('/profile', verifyServerJwt, profile);

module.exports = router;
