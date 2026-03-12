import { Router } from "express";
import {
  getLessons,
  createLesson,
  updateLesson,
} from "../controllers/lesson.controller.js";
import authMiddleware from "../middleware/auth.middleware.js";
import roleMiddleware from "../middleware/role.middleware.js";

const router = Router();

router.get("/", authMiddleware, getLessons);
router.post("/", authMiddleware, roleMiddleware("mentor"), createLesson);
router.put("/:id", authMiddleware, roleMiddleware("mentor"), updateLesson);

export default router;
