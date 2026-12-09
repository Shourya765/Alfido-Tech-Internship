const jwt = require('jsonwebtoken');
const User = require('../models/User');

const cookieOptions = () => ({
  httpOnly: true,                                   // JS cannot read it -> mitigates XSS token theft
  secure: process.env.NODE_ENV === 'production',    // HTTPS only in production
  sameSite: process.env.NODE_ENV === 'production' ? 'none' : 'lax',
  maxAge: 24 * 60 * 60 * 1000,
});

const sendToken = (user, status, res) => {
  const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN || '1d',
  });
  res.status(status).cookie('token', token, cookieOptions()).json({
    user: { id: user._id, name: user.name, email: user.email },
  });
};

exports.signup = async (req, res, next) => {
  try {
    const { name, email, password } = req.body;
    const user = await User.create({ name, email, password });
    sendToken(user, 201, res);
  } catch (e) { next(e); }
};

exports.login = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email }).select('+password');
    // Same message for wrong email / wrong password: avoids user enumeration
    if (!user || !(await user.matchPassword(password || ''))) {
      res.status(401);
      throw new Error('Invalid email or password');
    }
    sendToken(user, 200, res);
  } catch (e) { next(e); }
};

exports.logout = (req, res) => {
  res.clearCookie('token', { ...cookieOptions(), maxAge: undefined }).json({ message: 'Logged out' });
};

exports.me = (req, res) => {
  res.json({ user: { id: req.user._id, name: req.user.name, email: req.user.email } });
};
