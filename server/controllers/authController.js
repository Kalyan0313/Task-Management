const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const ResponseHandler = require('../utils/responseHandler');
const db = require('../config/database');

const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key';

class AuthController {
  // Register user
  static async register(req, res) {
    try {
      const { name, email, password } = req.body;

      // Check if user exists
      const [existingUser] = await db.promise().query(
        'SELECT * FROM users WHERE email = ?',
        [email]
      );

      if (existingUser.length > 0) {
        return ResponseHandler.sendConflict(res, 'User already exists');
      }

      // Hash password
      const hashedPassword = await bcrypt.hash(password, 10);

      // Create user
      const [result] = await db.promise().query(
        'INSERT INTO users (name, email, password) VALUES (?, ?, ?)',
        [name, email, hashedPassword]
      );

      // Generate token
      const token = jwt.sign(
        { userId: result.insertId, email },
        JWT_SECRET,
        { expiresIn: '24h' }
      );

      const userData = { id: result.insertId, name, email };
      return ResponseHandler.sendCreated(res, { token, user: userData }, 'User created successfully');
    } catch (error) {
      return ResponseHandler.throwError(res, error, 'Registration failed');
    }
  }

  // Login user
  static async login(req, res) {
    try {
      const { email, password } = req.body;

      // Find user
      const [users] = await db.promise().query(
        'SELECT * FROM users WHERE email = ?',
        [email]
      );

      if (users.length === 0) {
        return ResponseHandler.sendUnauthorized(res, 'Invalid credentials');
      }

      const user = users[0];

      // Check password
      const isValidPassword = await bcrypt.compare(password, user.password);
      if (!isValidPassword) {
        return ResponseHandler.sendUnauthorized(res, 'Invalid credentials');
      }

      // Generate token
      const token = jwt.sign(
        { userId: user.id, email: user.email },
        JWT_SECRET,
        { expiresIn: '24h' }
      );

      const userData = { id: user.id, name: user.name, email: user.email };
      return ResponseHandler.sendSuccess(res, { token, user: userData }, 'Login successful');
    } catch (error) {
      return ResponseHandler.throwError(res, error, 'Login failed');
    }
  }
}

module.exports = AuthController;
