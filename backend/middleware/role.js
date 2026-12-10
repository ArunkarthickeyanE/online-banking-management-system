const requireRole = (...roles) => {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({ success: false, message: 'User unauthenticated' });
    }
    if (!roles.includes(req.user.role)) {
      return res.status(403).json({
        success: false,
        message: `Access forbidden: User role '${req.user.role}' is not authorized for this action`
      });
    }
    next();
  };
};

module.exports = { requireRole };
