import mongoose from "mongoose";
import Lesson from '../models/lesson.model.js';
import { ApiError, ApiResponse, asyncHandler } from "../utils/apiHelper.js";

export const getLessons = asyncHandler(async (req, res) => {
  const lessons = await Lesson.find().populate("mentorId", "name email");
  res.status(200).json(new ApiResponse(200, lessons));
});

export const createLesson = asyncHandler(async (req, res) => {
  const { title, description } = req.body;

  if (!title) {
    throw new ApiError(400, "title is required");
  }

  if (typeof title !== "string" || title.trim().length < 3) {
    throw new ApiError(400, "Title must be at least 3 characters");
  }

  if (description !== undefined && typeof description !== "string") {
    throw new ApiError(400, "Description must be a string");
  }

  const lesson = await Lesson.create({
    title: title.trim(),
    description: description?.trim(),
    mentorId: req.user.id,
  });

  res
    .status(201)
    .json(new ApiResponse(201, lesson, "Lesson created successfully"));
});

export const updateLesson = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const { title, description } = req.body;

  if (!mongoose.Types.ObjectId.isValid(id)) {
    throw new ApiError(400, "Invalid lesson id");
  }

  const lesson = await Lesson.findOne({ _id: id, mentorId: req.user.id });
  if (!lesson) {
    throw new ApiError(404, "Lesson not found or does not belong to you");
  }

  if (title !== undefined) {
    if (typeof title !== "string" || title.trim().length < 3) {
      throw new ApiError(400, "Title must be at least 3 characters");
    }
    lesson.title = title.trim();
  }

  if (description !== undefined) {
    if (typeof description !== "string") {
      throw new ApiError(400, "Description must be a string");
    }
    lesson.description = description.trim();
  }

  await lesson.save();

  res
    .status(200)
    .json(new ApiResponse(200, lesson, "Lesson updated successfully"));
});
