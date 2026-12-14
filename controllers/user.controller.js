const bcrypt = require('bcrypt');
const { body, validationResult } = require('express-validator');
const User = require('../libs/models/user.model');

const validateSignup = [
  body('email', 'Email must not be empty').notEmpty(),
  body('email', 'Please enter a valid email address').isEmail(),
  body('password', 'Password must not be empty').notEmpty(),
  body('password', 'Password must be 6+ characters long').isLength({ min: 6 }),
  body('repeatPassword', 'Repeat Password must not be empty').notEmpty(),
  body('repeatPassword', 'Passwords do not match').custom(
    (value, { req }) => value === req.body.password
  ),
];

const validateLogin = [
  body('email', 'Email must not be empty').notEmpty(),
  body('password', 'Password must not be empty').notEmpty(),
];

const signup = async (req, res) => {
  const validationErrors = validationResult(req);

  if (!validationErrors.isEmpty()) {
    req.flash('errors', validationErrors.array());
    req.flash('data', req.body);
    return res.redirect('/signup');
  }

  const { email, password } = req.body;
  const existingUser = await User.findOne({ email });

  if (existingUser) {
    req.flash('data', req.body);
    req.flash('info', {
      message: 'Email is already registered. Try to login instead',
      type: 'error',
    });
    return res.redirect('/signup');
  }

  const hashedPassword = await bcrypt.hash(password, 10);
  await User.create({
    email,
    password: hashedPassword,
  });

  if (req.session) {
    req.session.userId = null;
  }

  req.flash('info', {
    message: 'Account created! Please log in.',
    type: 'success',
  });
  return res.redirect('/login');
};

const login = async (req, res) => {
  const validationErrors = validationResult(req);

  if (!validationErrors.isEmpty()) {
    req.flash('errors', validationErrors.array());
    req.flash('data', req.body);
    return res.redirect('/login');
  }

  const { email, password } = req.body;
  const user = await User.findOne({ email });

  if (!user) {
    req.flash('info', {
      message: 'Email is not registered',
      type: 'error',
    });
    req.flash('data', req.body);
    return res.redirect('/login');
  }

  const passwordMatch = await bcrypt.compare(password, user.password);

  if (!passwordMatch) {
    req.flash('info', {
      message: 'Wrong Password',
      type: 'error',
    });
    req.flash('data', req.body);
    return res.redirect('/login');
  }

  req.session.userId = user._id;
  req.flash('info', {
    message: 'Login Successful',
    type: 'success',
  });
  return res.redirect('/dashboard');
};

const logout = (req, res) => {
  req.session.userId = null;
  req.flash('info', {
    message: 'Logout Successful',
    type: 'success',
  });
  return res.redirect('/');
};

module.exports = {
  validateSignup,
  signup,
  validateLogin,
  login,
  logout,
};