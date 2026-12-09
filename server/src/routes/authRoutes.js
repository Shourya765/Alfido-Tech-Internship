const router = require('express').Router();
const rateLimit = require('express-rate-limit');
const protect = require('../middleware/auth');
const c = require('../controllers/authController');

const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 20,
  message: { message: 'Too many attempts, please try again later' },
});

router.post('/signup', authLimiter, c.signup);
router.post('/login', authLimiter, c.login);
router.post('/logout', c.logout);
router.get('/me', protect, c.me);

module.exports = router;
