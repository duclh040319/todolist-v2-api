import { Router } from "express";

import todoController from "./todo.controller.js";
import auth from '../../middleware/auth.middleware.js';

const router = Router();

router.use(auth)

router.delete('/:id', todoController.deleteTodo);
router.get('/:id', todoController.getTodo);
router.post('/', todoController.createTodo);
router.get('/', todoController.getTodos);

export default router;