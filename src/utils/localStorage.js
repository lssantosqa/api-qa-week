const bcrypt = require('bcryptjs');

// In-memory storage
let users = [];
let nextId = 1;

// Initialize storage with default admin user
const initializeStorage = () => {
  if (users.length === 0) {
    const hashedPassword = bcrypt.hashSync('!Qa54321', 10);
    users.push({
      id: nextId++,
      name: 'Admin User',
      email: 'admqa@dotgroup.com.br',
      password: hashedPassword,
      role: 'Administrador',
      salary: 10000
    });
    console.log('Default admin user created');
  }
};

const getUsers = () => {
  return users;
};

const getUserById = (id) => {
  return users.find(user => user.id === parseInt(id));
};

const getUsersByName = (name) => {
  return users.filter(user => 
    user.name.toLowerCase().includes(name.toLowerCase())
  );
};

const getUserByEmail = (email) => {
  return users.find(user => user.email === email);
};

const createUser = (userData) => {
  const newUser = {
    id: nextId++,
    ...userData
  };
  users.push(newUser);
  return { ...newUser, password: undefined }; // Return user without password
};

const updateUser = (id, userData) => {
  const index = users.findIndex(user => user.id === parseInt(id));
  if (index !== -1) {
    users[index] = { ...users[index], ...userData };
    return { ...users[index], password: undefined }; // Return user without password
  }
  return null;
};

const deleteUser = (id) => {
  const index = users.findIndex(user => user.id === parseInt(id));
  if (index !== -1) {
    const deletedUser = users[index];
    users.splice(index, 1);
    return { ...deletedUser, password: undefined }; // Return deleted user without password
  }
  return null;
};

module.exports = {
  initializeStorage,
  getUsers,
  getUserById,
  getUsersByName,
  getUserByEmail,
  createUser,
  updateUser,
  deleteUser
};
