const express = require('express');
const cors = require('cors');
const swaggerUi = require('swagger-ui-express');
const userRoutes = require('./routes/userRoutes');
const { specs } = require('./swagger/swagger');
const { initializeStorage } = require('./utils/localStorage');

// Initialize app
const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Initialize local storage with default admin user
initializeStorage();

// Routes
app.use('/api/users', userRoutes);

// Swagger documentation
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(specs));

// Basic route
app.get('/', (req, res) => {
  res.json({ message: 'Welcome to User API', documentation: '/api-docs' });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(err.statusCode || 500).json({
    message: err.message || 'Internal Server Error'
  });
});

module.exports = app;
