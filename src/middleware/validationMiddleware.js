const { body, validationResult } = require('express-validator');
const UserModel = require('../models/userModel');

// Middleware to handle validation results
const validate = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  next();
};

// User validation rules
const userValidationRules = () => {
  return [
    body('name')
      .trim()
      .notEmpty().withMessage('Nome é obrigatório'),
      
    body('email')
      .trim()
      .isEmail().withMessage('Email inválido')
      .custom(async (email, { req }) => {
        if (req.method === 'POST' || (req.method === 'PUT' && req.body.email)) {
          const exists = await UserModel.isEmailTaken(email);
          if (exists && (!req.params.id || req.params.id && getUserById(req.params.id).email !== email)) {
            throw new Error('Email já está sendo utilizado');
          }
        }
        return true;
      }),
      
    body('password')
      .if((value, { req }) => req.method === 'POST' || (req.method === 'PUT' && req.body.password))
      .isLength({ min: 8 }).withMessage('Senha deve ter no mínimo 8 caracteres'),
      
    body('role')
      .trim()
      .notEmpty().withMessage('Cargo é obrigatório'),
      
    body('salary')
      .isInt().withMessage('Remuneração deve ser um número inteiro')
  ];
};

// Login validation rules
const loginValidationRules = () => {
  return [
    body('email')
      .trim()
      .isEmail().withMessage('Email inválido'),
      
    body('password')
      .notEmpty().withMessage('Senha é obrigatória')
  ];
};

module.exports = {
  validate,
  userValidationRules,
  loginValidationRules
};
