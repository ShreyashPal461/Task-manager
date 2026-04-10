const express = require('express');
const router = express.Router();
const taskController = require('../controllers/taskController');

// Standard CRUD routes
router.get('/', taskController.getTasks);
router.post('/', taskController.addTask);
router.patch('/:id', taskController.updateTask);
router.delete('/:id', taskController.deleteTask);

module.exports = router;
