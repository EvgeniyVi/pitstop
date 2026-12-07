import { Router } from 'express';
import { userController } from '../controller/user.controller.js';



const router = Router();

router.get('/', userController.getAll);
router.get('/:id', userController.getById);

export default router;