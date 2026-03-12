import { Router } from 'express';
import { createSession, getSessionsByLesson, updateSession, joinSession } from '../controllers/session.controller.js';
import authMiddleware from '../middleware/auth.middleware.js';
import roleMiddleware from '../middleware/role.middleware.js';

const router = Router();

router.post('/', authMiddleware, roleMiddleware('mentor'), createSession);
router.put('/:id', authMiddleware, roleMiddleware('mentor'), updateSession);
router.post('/:id/join', authMiddleware, roleMiddleware('parent'), joinSession);

export default router;