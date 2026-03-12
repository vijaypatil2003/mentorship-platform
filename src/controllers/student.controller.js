import mongoose from "mongoose";
import Student from '../models/student.model.js';
import { ApiError, ApiResponse, asyncHandler } from "../utils/apiHelper.js";

export const createStudent = asyncHandler(async (req, res) => {
  const { name, age } = req.body;

  if (!name) {
    throw new ApiError(400, "name is required");
  }

  if (typeof name !== "string" || name.trim().length < 2) {
    throw new ApiError(400, "Name must be at least 2 characters");
  }

  if (age !== undefined) {
    if (
      typeof age !== "number" ||
      !Number.isInteger(age) ||
      age < 1 ||
      age > 100
    ) {
      throw new ApiError(400, "Age must be a valid integer between 1 and 100");
    }
  }

  const student = await Student.create({
    name: name.trim(),
    age,
    parentId: req.user.id,
  });

  res
    .status(201)
    .json(new ApiResponse(201, student, "Student created successfully"));
});

export const getStudents = asyncHandler(async (req, res) => {
  const students = await Student.find({ parentId: req.user.id });
  res.status(200).json(new ApiResponse(200, students));
});

export const updateStudent = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const { name, age } = req.body;

  if (!mongoose.Types.ObjectId.isValid(id)) {
    throw new ApiError(400, "Invalid student id");
  }

  const student = await Student.findOne({ _id: id, parentId: req.user.id });
  if (!student) {
    throw new ApiError(404, "Student not found or does not belong to you");
  }

  if (name !== undefined) {
    if (typeof name !== "string" || name.trim().length < 2) {
      throw new ApiError(400, "Name must be at least 2 characters");
    }
    student.name = name.trim();
  }

  if (age !== undefined) {
    if (
      typeof age !== "number" ||
      !Number.isInteger(age) ||
      age < 1 ||
      age > 100
    ) {
      throw new ApiError(400, "Age must be a valid integer between 1 and 100");
    }
    student.age = age;
  }

  await student.save();

  res
    .status(200)
    .json(new ApiResponse(200, student, "Student updated successfully"));
});
