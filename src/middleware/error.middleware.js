import { ApiError } from "../utils/apiHelper.js";

const errorMiddleware = (err, req, res, next) => {
   console.error(
    `\n🔴 [${new Date().toISOString()}] ${req.method} ${req.originalUrl}`,
  );
  console.error(`   Message : ${err.message}`);
  console.error(`   Stack   : ${err.stack}\n`);

  if (err instanceof ApiError) {
    return res.status(err.statusCode).json({
      success: false,
      statusCode: err.statusCode,
      message: err.message,
      errors: err.errors, // field-level errors e.g. validation
    });
  }

  // Unexpected / unhandled errors
  res.status(500).json({
    success: false,
    statusCode: 500,
    message: "Internal server error",
    errors: [],
  });
};

export default errorMiddleware;
