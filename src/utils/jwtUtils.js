const jwt = require('jsonwebtoken');
const NodeCache = require('node-cache');

// JWT Secret - In production, use environment variables
const JWT_SECRET = 'your_jwt_secret_key';

// Cache to store valid tokens (1 hour TTL = 3600 seconds)
const tokenCache = new NodeCache({ stdTTL: 3600 });

const generateToken = (userId, email) => {
  const token = jwt.sign(
    { userId, email },
    JWT_SECRET,
    { expiresIn: '1h' }
  );
  
  // Store token in cache
  tokenCache.set(token, userId);
  
  return token;
};

const verifyToken = (token) => {
  try {
    // Check if token exists in cache
    if (!tokenCache.has(token)) {
      return { valid: false, message: 'Token inválido ou expirado' };
    }
    
    const decoded = jwt.verify(token, JWT_SECRET);
    return { valid: true, userId: decoded.userId, email: decoded.email };
  } catch (error) {
    // If token verification fails, remove from cache
    tokenCache.del(token);
    return { valid: false, message: 'Token inválido ou expirado' };
  }
};

const invalidateToken = (token) => {
  tokenCache.del(token);
};

module.exports = {
  generateToken,
  verifyToken,
  invalidateToken
};
