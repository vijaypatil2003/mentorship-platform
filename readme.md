# mentor Backend

REST API for a mentorship platform where parents, students, and mentors interact.

## Tech Stack

- Node.js + Express.js
- MongoDB + Mongoose
- JWT Authentication
- bcryptjs

## Project Structure

```
mentor-backend/
├── src/
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   │   ├── auth.controller.js
│   │   ├── booking.controller.js
│   │   ├── lesson.controller.js
│   │   ├── session.controller.js
│   │   └── student.controller.js
│   ├── middleware/
│   │   ├── auth.middleware.js
│   │   ├── error.middleware.js
│   │   └── role.middleware.js
│   ├── models/
│   │   ├── Booking.js
│   │   ├── Lesson.js
│   │   ├── Session.js
│   │   ├── Student.js
│   │   └── User.js
│   ├── routes/
│   │   ├── auth.routes.js
│   │   ├── booking.routes.js
│   │   ├── index.js
│   │   ├── lesson.routes.js
│   │   ├── session.routes.js
│   │   └── student.routes.js
│   ├── utils/
│   │   └── apiHelper.js
│   └── app.js
├── .env.example
├── package.json
└── server.js
```

## Getting Started

### Prerequisites

- Node.js v18+
- MongoDB running locally or a MongoDB Atlas URI

### Installation

```bash
git clone <repo-url>
cd mentor-backend
npm install
```

### Environment Variables

```bash
cp .env.example .env
```

Update `.env` with your values:

```
PORT=3000
MONGO_URI=mongodb://localhost:27017/mentor
JWT_SECRET=your_jwt_secret_key
```

### Run

```bash
# development
npm run dev

# production
npm start
```

## API Reference

All endpoints are prefixed with `/api`.

Authentication uses Bearer tokens:

```
Authorization: Bearer <token>
```

---

### Auth

| Method | Endpoint           | Access | Description                  |
| ------ | ------------------ | ------ | ---------------------------- |
| POST   | `/api/auth/signup` | Public | Register as parent or mentor |
| POST   | `/api/auth/login`  | Public | Login                        |
| GET    | `/api/auth/me`     | Auth   | Get current user             |

**POST /api/auth/signup**

```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "secret123",
  "role": "parent"
}
```

**POST /api/auth/login**

```json
{
  "email": "john@example.com",
  "password": "secret123"
}
```

---

### Students

> Parent only

| Method | Endpoint            | Description                          |
| ------ | ------------------- | ------------------------------------ |
| POST   | `/api/students`     | Create a student                     |
| GET    | `/api/students`     | Get all students belonging to parent |
| PUT    | `/api/students/:id` | Update a student                     |

**POST /api/students**

```json
{
  "name": "Ali",
  "age": 12
}
```

---

### Lessons

| Method | Endpoint           | Access | Description       |
| ------ | ------------------ | ------ | ----------------- |
| GET    | `/api/lessons`     | Auth   | Get all lessons   |
| POST   | `/api/lessons`     | Mentor | Create a lesson   |
| PUT    | `/api/lessons/:id` | Mentor | Update own lesson |

**POST /api/lessons**

```json
{
  "title": "Introduction to Math",
  "description": "Basic arithmetic and algebra"
}
```

---

### Bookings

> Parent only

| Method | Endpoint        | Description                            |
| ------ | --------------- | -------------------------------------- |
| GET    | `/api/bookings` | Get all bookings for parent's students |
| POST   | `/api/bookings` | Book a student into a lesson           |

**POST /api/bookings**

```json
{
  "studentId": "64f1a2b3c4d5e6f7a8b9c0d1",
  "lessonId": "64f1a2b3c4d5e6f7a8b9c0d2"
}
```

---

### Sessions

| Method | Endpoint                    | Access | Description                   |
| ------ | --------------------------- | ------ | ----------------------------- |
| POST   | `/api/sessions`             | Mentor | Create a session for a lesson |
| PUT    | `/api/sessions/:id`         | Mentor | Update own session            |
| POST   | `/api/sessions/:id/join`    | Parent | Join a session with a student |
| GET    | `/api/lessons/:id/sessions` | Auth   | Get all sessions for a lesson |

**POST /api/sessions**

```json
{
  "lessonId": "64f1a2b3c4d5e6f7a8b9c0d2",
  "date": "2025-06-01T10:00:00.000Z",
  "topic": "Algebra basics",
  "summary": "Covered equations and variables"
}
```

**POST /api/sessions/:id/join**

```json
{
  "studentId": "64f1a2b3c4d5e6f7a8b9c0d1"
}
```

---

## Error Format

All errors follow this structure:

```json
{
  "message": "Error description"
}
```

## Response Format

All successful responses follow this structure:

```json
{
  "statusCode": 200,
  "data": {},
  "message": "Success"
}
```
