
 
import mongoose from 'mongoose';
import Booking from '../models/booking.model.js';
import Student from '../models/student.model.js';
import Lesson from '../models/lesson.model.js';
import { ApiError, ApiResponse, asyncHandler } from '../utils/apiHelper.js';

export const getBookings = asyncHandler(async (req, res) => {
  const students = await Student.find({ parentId: req.user.id }).select('_id');
  const studentIds = students.map((s) => s._id);

  const bookings = await Booking.find({ studentId: { $in: studentIds } })
    .populate('studentId', 'name age')
    .populate('lessonId', 'title description');

  res.status(200).json(new ApiResponse(200, bookings));
});

export const createBooking = asyncHandler(async (req, res) => {
  const { studentId, lessonId } = req.body;

  if (!studentId || !lessonId) {
    throw new ApiError(400, 'studentId and lessonId are required');
  }

  if (!mongoose.Types.ObjectId.isValid(studentId)) {
    throw new ApiError(400, 'Invalid studentId');
  }

  if (!mongoose.Types.ObjectId.isValid(lessonId)) {
    throw new ApiError(400, 'Invalid lessonId');
  }

  const student = await Student.findOne({ _id: studentId, parentId: req.user.id });
  if (!student) {
    throw new ApiError(404, 'Student not found or does not belong to you');
  }

  const lesson = await Lesson.findById(lessonId);
  if (!lesson) {
    throw new ApiError(404, 'Lesson not found');
  }

  const existingBooking = await Booking.findOne({ studentId, lessonId });
  if (existingBooking) {
    throw new ApiError(409, 'Student is already booked for this lesson');
  }

  const booking = await Booking.create({ studentId, lessonId });

  res.status(201).json(new ApiResponse(201, booking, 'Booking created successfully'));
});