const { verifyToken } = require('../utils/jwtUtils');

// Middleware to verify JWT token
const authMiddleware = (req, res, next) => {
  try {
    // Get token from header
    const token = req.headers.authorization?.split(' ')[1];
    
    if (!token) {
      return res.status(401).json({ message: 'Token de autenticação não fornecido' });
    }
    
    // Verify token
    const result = verifyToken(token);
    
    if (!result.valid) {
      return res.status(401).json({ message: result.message });
    }
    
    // Add user info to request
    req.user = {
      id: result.userId,
      email: result.email
    };
    
    next();
  } catch (error) {
    console.error('Auth middleware error:', error);
    res.status(401).json({ message: 'Falha na autenticação' });
  }
};

module.exports = authMiddleware;
