const express = require('express');
const taskController = require('../controllers/taskController');
const verifyToken = require('../middleware/verifyToken');

const router = express.Router();

// All task routes require authentication
router.use(verifyToken);

router.route('/')
  .post(taskController.createTask)
  .get(taskController.getTasks);

router.route('/:id')
  .get(taskController.getTask)
  .patch(taskController.updateTask)
  .delete(taskController.deleteTask);

module.exports = router;
