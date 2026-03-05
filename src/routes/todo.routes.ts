import { Router } from 'express';
import * as Controller from '../controllers/todo.controller.js';

const router = Router();

router.get('/', Controller.getAllTodos);
router.get('/:id', Controller.getTodoById);
router.post('/', Controller.createTodo);
router.put('/:id', Controller.updateTodo);
router.delete('/:id', Controller.deleteTodo);

export default router;