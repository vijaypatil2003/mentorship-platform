import { Router } from 'express';
import { getBookings, createBooking } from '../controllers/booking.controller.js';
import authMiddleware from '../middleware/auth.middleware.js';
import roleMiddleware from '../middleware/role.middleware.js';

const router = Router();

router.use(authMiddleware, roleMiddleware('parent'));

router.get('/', getBookings);
router.post('/', createBooking);

export default router;