/**
 * requireRole: middleware factory to allow only certain roles
 * usage: requireRole('ADMIN') OR requireRole('ADMIN','USER')
 */
function requireRole(...allowedRoles) {
  return (req, res, next) => {
    try {
      if (!req.user) return res.status(401).json({ error: 'unauthenticated' });
      if (!allowedRoles.includes(req.user.role)) {
        return res.status(403).json({ error: 'forbidden' });
      }
      next();
    } catch (err) {
      next(err);
    }
  };
}

module.exports = { requireRole };


