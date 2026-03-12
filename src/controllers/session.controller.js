import mongoose from 'mongoose';
import Session from '../models/session.model.js';
import Lesson from '../models/lesson.model.js';
import Booking from '../models/booking.model.js';
import Student from '../models/student.model.js';
import { ApiError, ApiResponse, asyncHandler } from '../utils/apiHelper.js';

export const createSession = asyncHandler(async (req, res) => {
  const { lessonId, date, topic, summary } = req.body;

  if (!lessonId || !date || !topic) {
    throw new ApiError(400, "lessonId, date and topic are required");
  }

  if (!mongoose.Types.ObjectId.isValid(lessonId)) {
    throw new ApiError(400, "Invalid lessonId");
  }

  if (isNaN(new Date(date).getTime())) {
    throw new ApiError(400, "Invalid date format");
  }

  if (typeof topic !== "string" || topic.trim().length < 3) {
    throw new ApiError(400, "Topic must be at least 3 characters");
  }

  if (summary !== undefined && typeof summary !== "string") {
    throw new ApiError(400, "Summary must be a string");
  }

  const lesson = await Lesson.findOne({ _id: lessonId, mentorId: req.user.id });
  if (!lesson) {
    throw new ApiError(404, "Lesson not found or does not belong to you");
  }

  const session = await Session.create({
    lessonId,
    date: new Date(date),
    topic: topic.trim(),
    summary: summary?.trim(),
  });

  res
    .status(201)
    .json(new ApiResponse(201, session, "Session created successfully"));
});

export const getSessionsByLesson = asyncHandler(async (req, res) => {
  const { id } = req.params;

  if (!mongoose.Types.ObjectId.isValid(id)) {
    throw new ApiError(400, "Invalid lesson id");
  }

  const lesson = await Lesson.findById(id);
  if (!lesson) {
    throw new ApiError(404, "Lesson not found");
  }

  const sessions = await Session.find({ lessonId: id });
  res.status(200).json(new ApiResponse(200, sessions));
});

export const updateSession = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const { date, topic, summary } = req.body;

  if (!mongoose.Types.ObjectId.isValid(id)) {
    throw new ApiError(400, "Invalid session id");
  }

  const session = await Session.findById(id);
  if (!session) {
    throw new ApiError(404, "Session not found");
  }

  const lesson = await Lesson.findOne({
    _id: session.lessonId,
    mentorId: req.user.id,
  });
  if (!lesson) {
    throw new ApiError(403, "You are not allowed to update this session");
  }

  if (date !== undefined) {
    if (isNaN(new Date(date).getTime())) {
      throw new ApiError(400, "Invalid date format");
    }
    session.date = new Date(date);
  }

  if (topic !== undefined) {
    if (typeof topic !== "string" || topic.trim().length < 3) {
      throw new ApiError(400, "Topic must be at least 3 characters");
    }
    session.topic = topic.trim();
  }

  if (summary !== undefined) {
    if (typeof summary !== "string") {
      throw new ApiError(400, "Summary must be a string");
    }
    session.summary = summary.trim();
  }

  await session.save();

  res
    .status(200)
    .json(new ApiResponse(200, session, "Session updated successfully"));
});

export const joinSession = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const { studentId } = req.body;

  if (!mongoose.Types.ObjectId.isValid(id)) {
    throw new ApiError(400, "Invalid session id");
  }

  if (!studentId) {
    throw new ApiError(400, "studentId is required");
  }

  if (!mongoose.Types.ObjectId.isValid(studentId)) {
    throw new ApiError(400, "Invalid studentId");
  }

  const session = await Session.findById(id);
  if (!session) {
    throw new ApiError(404, "Session not found");
  }

  const student = await Student.findOne({
    _id: studentId,
    parentId: req.user.id,
  });
  if (!student) {
    throw new ApiError(404, "Student not found or does not belong to you");
  }

  const booking = await Booking.findOne({
    studentId,
    lessonId: session.lessonId,
  });
  if (!booking) {
    throw new ApiError(403, "Student is not booked for this lesson");
  }

  if (session.attendees.includes(studentId)) {
    throw new ApiError(409, "Student already joined this session");
  }

  session.attendees.push(studentId);
  await session.save();

  res
    .status(200)
    .json(new ApiResponse(200, session, "Student joined session successfully"));
});
