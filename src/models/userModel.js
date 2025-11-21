const bcrypt = require('bcryptjs');
const {
  getUserById,
  getUsersByName,
  getUserByEmail,
  createUser,
  updateUser,
  deleteUser,
  getUsers
} = require('../utils/localStorage');

class UserModel {
  static async getAllUsers() {
    const users = getUsers();
    return users.map(user => ({ ...user, password: undefined }));
  }
  
  static async getUserById(id) {
    const user = getUserById(id);
    if (user) {
      return { ...user, password: undefined };
    }
    return null;
  }
  
  static async getUsersByName(name) {
    const users = getUsersByName(name);
    return users.map(user => ({ ...user, password: undefined }));
  }
  
  static async createUser(userData) {
    // Hash password
    const hashedPassword = await bcrypt.hash(userData.password, 10);
    
    // Create user with hashed password
    return createUser({
      ...userData,
      password: hashedPassword
    });
  }
  
  static async updateUser(id, userData) {
    // If password is being updated, hash it
    if (userData.password) {
      userData.password = await bcrypt.hash(userData.password, 10);
    }
    
    return updateUser(id, userData);
  }
  
  static async deleteUser(id) {
    return deleteUser(id);
  }
  
  static async findByEmailAndValidate(email, password) {
    const user = getUserByEmail(email);
    
    if (!user) {
      return null;
    }
    
    const isPasswordValid = await bcrypt.compare(password, user.password);
    
    if (!isPasswordValid) {
      return null;
    }
    
    return { ...user, password: undefined };
  }
  
  static async isEmailTaken(email) {
    const user = getUserByEmail(email);
    return !!user;
  }
}

module.exports = UserModel;
