const express = require('express');
const router = express.Router();
const {
  validateSignup,
  signup,
  validateLogin,
  login,
  logout,
} = require('../controllers/user.controller');
const { redirectAuthenticated } = require('../libs/middleware');

router.get('/', (req, res) => {
  res.render('pages/index', {
    title: 'Finly',
    info: req.flash('info')[0],
  });
});

router.get('/login', redirectAuthenticated, (req, res) => {
  res.render('pages/login', {
    title: 'Sign in',
    user: req.flash('data')[0],
    info: req.flash('info')[0],
    errors: req.flash('errors'),
  });
});

router.post('/login', validateLogin, login);

router.get('/signup', redirectAuthenticated, (req, res) => {
  res.render('pages/signup', {
    title: 'Sign up',
    user: req.flash('data')[0],
    info: req.flash('info')[0],
    errors: req.flash('errors'),
  });
});

router.post('/signup', validateSignup, signup);

router.get('/logout', logout);

module.exports = router;