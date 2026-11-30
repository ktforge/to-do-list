const express = require('express');

// controller functions for each route
const { create, read, removeTodo } = require('../controller');

const router = express.Router();

// POST /api/todo/create
router.post('/todo/create', create);
// GET /api/todos
router.get('/todos', read);
// DELETE /api/todo/:id
router.delete('/todo/:id', removeTodo);

module.exports = router;
