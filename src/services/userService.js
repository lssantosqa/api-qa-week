const UserModel = require('../models/userModel');
const { generateToken } = require('../utils/jwtUtils');

class UserService {
  static async getAllUsers() {
    return await UserModel.getAllUsers();
  }
  
  static async getUserById(id) {
    const user = await UserModel.getUserById(id);
    if (!user) {
      throw { statusCode: 404, message: 'Usuário não encontrado' };
    }
    return user;
  }
  
  static async getUsersByName(name) {
    return await UserModel.getUsersByName(name);
  }
  
  static async createUser(userData) {
    // Check if email is already taken
    const emailExists = await UserModel.isEmailTaken(userData.email);
    if (emailExists) {
      throw { statusCode: 400, message: 'Email já está sendo utilizado' };
    }
    
    return await UserModel.createUser(userData);
  }
  
  static async updateUser(id, userData) {
    // Check if user exists
    const existingUser = await UserModel.getUserById(id);
    if (!existingUser) {
      throw { statusCode: 404, message: 'Usuário não encontrado' };
    }
    
    // Check if trying to update email to one that's already taken
    if (userData.email && userData.email !== existingUser.email) {
      const emailExists = await UserModel.isEmailTaken(userData.email);
      if (emailExists) {
        throw { statusCode: 400, message: 'Email já está sendo utilizado' };
      }
    }
    
    return await UserModel.updateUser(id, userData);
  }
  
  static async deleteUser(id) {
    const deletedUser = await UserModel.deleteUser(id);
    if (!deletedUser) {
      throw { statusCode: 404, message: 'Usuário não encontrado' };
    }
    return deletedUser;
  }
  
  static async login(email, password) {
    const user = await UserModel.findByEmailAndValidate(email, password);
    if (!user) {
      throw { statusCode: 401, message: 'Email ou senha inválidos' };
    }
    
    // Generate JWT token
    const token = generateToken(user.id, user.email);
    
    return {
      user,
      token
    };
  }
}

module.exports = UserService;
