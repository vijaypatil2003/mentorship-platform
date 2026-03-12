import { Router } from 'express';
import authRoutes from './auth.routes.js';
import studentRoutes from './student.routes.js';
import lessonRoutes from './lesson.routes.js';
import bookingRoutes from './booking.routes.js';
import sessionRoutes from './session.routes.js';

const router = Router();

router.use('/auth', authRoutes);
router.use('/students', studentRoutes);
router.use('/lessons', lessonRoutes);
router.use('/bookings', bookingRoutes);
router.use('/sessions', sessionRoutes);

export default router;