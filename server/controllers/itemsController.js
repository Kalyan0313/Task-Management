const ResponseHandler = require('../utils/responseHandler');
const db = require('../config/database');

class ItemsController {
  // Get all items
  static async getItems(req, res) {
    try {
      const [items] = await db.promise().query(
        'SELECT * FROM items WHERE user_id = ? ORDER BY created_at DESC',
        [req.user.userId]
      );
      return ResponseHandler.sendSuccess(res, items, 'Items retrieved successfully');
    } catch (error) {
      return ResponseHandler.throwError(res, error, 'Failed to retrieve items');
    }
  }

  // Create item
  static async createItem(req, res) {
    try {
      const { name, description, price, category } = req.body;
      
      const [result] = await db.promise().query(
        'INSERT INTO items (name, description, price, category, user_id) VALUES (?, ?, ?, ?, ?)',
        [name, description, price, category, req.user.userId]
      );

      const itemData = { id: result.insertId, name, description, price, category };
      return ResponseHandler.sendCreated(res, itemData, 'Item created successfully');
    } catch (error) {
      return ResponseHandler.throwError(res, error, 'Failed to create item');
    }
  }

  // Update item
  static async updateItem(req, res) {
    try {
      const { id } = req.params;
      const { name, description, price, category } = req.body;

      const [result] = await db.promise().query(
        'UPDATE items SET name = ?, description = ?, price = ?, category = ? WHERE id = ? AND user_id = ?',
        [name, description, price, category, id, req.user.userId]
      );

      if (result.affectedRows === 0) {
        return ResponseHandler.sendNotFound(res, 'Item not found');
      }

      const itemData = { id, name, description, price, category };
      return ResponseHandler.sendUpdated(res, itemData, 'Item updated successfully');
    } catch (error) {
      return ResponseHandler.throwError(res, error, 'Failed to update item');
    }
  }

  // Delete item
  static async deleteItem(req, res) {
    try {
      const { id } = req.params;

      const [result] = await db.promise().query(
        'DELETE FROM items WHERE id = ? AND user_id = ?',
        [id, req.user.userId]
      );

      if (result.affectedRows === 0) {
        return ResponseHandler.sendNotFound(res, 'Item not found');
      }

      return ResponseHandler.sendDeleted(res, 'Item deleted successfully');
    } catch (error) {
      return ResponseHandler.throwError(res, error, 'Failed to delete item');
    }
  }
}

module.exports = ItemsController;
