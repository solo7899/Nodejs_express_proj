const express = require("express");
const cors = require("cors");
const todoRouter = require("./routes/todoRoutes");
const authRouter = require("./routes/authRoutes");
const errorHandler = require("./middleware/errorHandler");
const auth = require("./middleware/auth");

const app = express();

// CORS configuration
app.use(
  cors({
    origin: function (origin, callback) {
      // Allow requests with no origin (like mobile apps or curl requests)
      if (!origin) return callback(null, true);

      // Allow localhost on any port for development
      if (
        origin.match(/^http:\/\/localhost:\d+$/) ||
        origin.match(/^http:\/\/127\.0\.0\.1:\d+$/)
      ) {
        return callback(null, true);
      }

      // Allow specific frontend URL from environment
      const allowedOrigins = process.env.FRONTEND_URL
        ? [process.env.FRONTEND_URL]
        : [];
      if (allowedOrigins.includes(origin)) {
        return callback(null, true);
      }

      callback(new Error("Not allowed by CORS"));
    },
    credentials: true,
  })
);

app.use(express.json());

// Public routes
app.get("/", (req, res) => {
  res.send("hello world");
});

app.use("/auth", authRouter);

// Protected routes
app.use(auth);
app.use("/todos", todoRouter);

app.use((req, res) => {
  res.status(404).send({ message: "Route not found" });
});

app.use(errorHandler);

module.exports = app;
