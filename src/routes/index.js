import { Router } from 'express';

import todoRoute from '../modules/todo/todo.route.js';
import authRoute from '../modules/auth/auth.route.js';

const router = Router();

router.use('/todos',todoRoute);
router.use('/auth',authRoute);

export default router;