const verifyUser = (req, res, next) => {
  if (!req.session.userId) {
    return res.redirect('/login');
  }
  return next();
};

const redirectAuthenticated = (req, res, next) => {
  if (req.session.userId) {
    return res.redirect('/dashboard');
  }
  return next();
};

module.exports = {
  verifyUser,
  redirectAuthenticated,
};