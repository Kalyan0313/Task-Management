const express = require('express');
const ItemsController = require('../controllers/itemsController');
const authenticateToken = require('../middleware/auth');
const router = express.Router();

// Apply auth middleware to all routes
router.use(authenticateToken);

// Get all items
router.get('/', ItemsController.getItems);

// Create item
router.post('/', ItemsController.createItem);

// Update item
router.put('/:id', ItemsController.updateItem);

// Delete item
router.delete('/:id', ItemsController.deleteItem);

module.exports = router;
