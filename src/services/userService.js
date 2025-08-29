const { prisma } = require('../../config/database');
const { hashPassword, comparePassword } = require('../utils/auth');

const createUser = async (userData) => {
  const hashedPassword = await hashPassword(userData.password);
  
  return await prisma.user.create({
    data: {
      username: userData.username,
      email: userData.email,
      passwordHash: hashedPassword
    },
    select: {
      id: true,
      username: true,
      email: true,
      createdAt: true
    }
  });
};

const findUserByEmail = async (email) => {
  return await prisma.user.findUnique({
    where: { email }
  });
};

const validateUserPassword = async (password, hashedPassword) => {
  return await comparePassword(password, hashedPassword);
};

module.exports = {
  createUser,
  findUserByEmail,
  validateUserPassword
};