// middleware/auth.js
module.exports = (requiredRole) => {
  return (req, res, next) => {
    const userRole = req.headers['x-user-role'];
    if (!userRole || userRole !== requiredRole) {
      return res.status(403).json({ message: "Akses ditolak" });
    }
    next();
  };
};