const express = require('express');
const router = express.Router();
const { authenticate } = require('../../middlewares/auth.middleware');
const { requireRole } = require('../../middlewares/role.middleware');
const tasksController = require('../../controllers/tasks.controller');

// All task routes are protected
router.use(authenticate);

// GET /api/v1/tasks  -> list tasks (admin -> all, user -> own)
router.get('/', tasksController.listTasks);

// POST /api/v1/tasks -> create task (owner = current user)
router.post('/', tasksController.createTask);

// GET /api/v1/tasks/:id -> get single task (owner or admin)
router.get('/:id', tasksController.getTask);

// PUT /api/v1/tasks/:id -> update task (owner or admin)
router.put('/:id', tasksController.updateTask);

// DELETE /api/v1/tasks/:id -> delete task (owner or admin)
router.delete('/:id', tasksController.deleteTask);

// Admin-only example route
router.get('/admin/all', requireRole('ADMIN'), tasksController.adminAllTasks);

module.exports = router;


