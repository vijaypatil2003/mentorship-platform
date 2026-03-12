import { Router } from 'express';
import { createStudent, getStudents, updateStudent } from '../controllers/student.controller.js';
import authMiddleware from '../middleware/auth.middleware.js';
import roleMiddleware from '../middleware/role.middleware.js';

const router = Router();

router.use(authMiddleware, roleMiddleware('parent'));

router.post('/', createStudent);
router.get('/', getStudents);
router.put('/:id', updateStudent);

export default router;