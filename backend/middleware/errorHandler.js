const errorHandler = (err, req, res, next) => {
  console.error("❌ Error Stack:", err.stack);

  // Default error state
  let statusCode = err.statusCode || 500;
  let message = err.message || "Internal Server Error";

  // Handle specific PostgreSQL errors
  if (err.code === "23505") { // Unique violation (e.g., duplicate email)
    statusCode = 400;
    message = "This record already exists.";
  }

  if (err.code === "22P02") { // Invalid input syntax (e.g., passing a string as ID)
    statusCode = 400;
    message = "Invalid data format provided.";
  }

  // Handle Razorpay specific errors if they provide a code
  if (err.error && err.error.code === "BAD_REQUEST_ERROR") {
    statusCode = 400;
    message = "Payment request failed. Please check your details.";
  }

  res.status(statusCode).json({
    success: false,
    message: message,
    // Only show stack trace in development mode for security
    stack: process.env.NODE_ENV === "development" ? err.stack : null,
  });
};

export default errorHandler;