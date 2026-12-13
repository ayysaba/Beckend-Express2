const jwt = require('jsonwebtoken');

const JWT_SECRET = process.env.JWT_SECRET || 'portfolio_jwt_secret_key_2026';

/**
 * Middleware JWT ტოკენის ვალიდაციისთვის.
 * ამოწმებს Authorization: Bearer <token> ჰედერს.
 */
function authenticateToken(req, res, next) {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.startsWith('Bearer ')
    ? authHeader.slice(7).trim()
    : null;

  if (!token) {
    return res.status(401).json({
      error: 'ავტორიზაცია აუცილებელია (ტოკენი არ არის გადმოცემული)'
    });
  }

  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    req.user = decoded;
    next();
  } catch (err) {
    return res.status(401).json({
      error: 'არავალიდური ან ვადაგასული ტოკენი'
    });
  }
}

module.exports = {
  authenticateToken,
  JWT_SECRET
};
