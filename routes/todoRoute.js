const express = require('express');
const { createController, getTodoController, deleteTodoController, updateTodoController } = require('../controllers/todoController');
const authmiddleware = require('../middlewares/authmiddleware');

const router = express.Router();


// create route
router.post('/create',authmiddleware, createController);

// get all todos

router.post('/getAll/:userId',authmiddleware,getTodoController)

// delete
router.delete('/delete/:id',authmiddleware, deleteTodoController)

// update
router.patch('/update/:id',authmiddleware,updateTodoController)

module.exports = router;