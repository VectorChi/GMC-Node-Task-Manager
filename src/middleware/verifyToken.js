const passport = require('passport');
const AppError = require('../utils/AppError');

const verifyToken = (req, res, next) => {
  passport.authenticate('jwt', { session: false }, (err, user) => {
    if (err) return next(err);
    if (!user) return next(new AppError('Not authenticated. Please log in.', 401));
    req.user = user;
    next();
  })(req, res, next);
};

module.exports = verifyToken;
