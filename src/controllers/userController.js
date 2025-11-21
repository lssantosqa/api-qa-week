const UserService = require('../services/userService');

class UserController {
  // Get all users
  static async getAllUsers(req, res, next) {
    try {
      const users = await UserService.getAllUsers();
      res.json(users);
    } catch (error) {
      next(error);
    }
  }
  
  // Get user by ID
  static async getUserById(req, res, next) {
    try {
      const user = await UserService.getUserById(req.params.id);
      res.json(user);
    } catch (error) {
      next(error);
    }
  }
  
  // Get users by name
  static async getUsersByName(req, res, next) {
    try {
      const { name } = req.query;
      if (!name) {
        return res.status(400).json({ message: 'Nome de busca não fornecido' });
      }
      
      const users = await UserService.getUsersByName(name);
      res.json(users);
    } catch (error) {
      next(error);
    }
  }
  
  // Create a new user
  static async createUser(req, res, next) {
    try {
      const userData = {
        name: req.body.name,
        email: req.body.email,
        password: req.body.password,
        role: req.body.role,
        salary: req.body.salary
      };
      
      const newUser = await UserService.createUser(userData);
      res.status(201).json(newUser);
    } catch (error) {
      next(error);
    }
  }
  
  // Update a user
  static async updateUser(req, res, next) {
    try {
      const { id } = req.params;
      const userData = {};
      
      // Only update fields that are provided
      if (req.body.name) userData.name = req.body.name;
      if (req.body.email) userData.email = req.body.email;
      if (req.body.password) userData.password = req.body.password;
      if (req.body.role) userData.role = req.body.role;
      if (req.body.salary !== undefined) userData.salary = req.body.salary;
      
      const updatedUser = await UserService.updateUser(id, userData);
      res.json(updatedUser);
    } catch (error) {
      next(error);
    }
  }
  
  // Delete a user
  static async deleteUser(req, res, next) {
    try {
      const { id } = req.params;
      const deletedUser = await UserService.deleteUser(id);
      res.json({ message: 'Usuário excluído com sucesso', user: deletedUser });
    } catch (error) {
      next(error);
    }
  }
  
  // User login
  static async login(req, res, next) {
    try {
      const { email, password } = req.body;
      const result = await UserService.login(email, password);
      
      res.json({
        message: 'Login realizado com sucesso',
        user: result.user,
        token: result.token
      });
    } catch (error) {
      next(error);
    }
  }
}

module.exports = UserController;
