const express = require("express");
const todoRouter = require("./routes/todoRoutes");
const authRouter = require("./routes/authRoutes");
const errorHandler = require("./middleware/errorHandler");
const auth = require("./middleware/auth");

const app = express();
app.use(express.json());

// Routes
app.use("/auth", authRouter);

app.use(auth);
app.use("/todos", todoRouter);

app.get("/", (req, res) => {
  res.send("hello world");
});

app.use((req, res) => {
  res.status(404).send({ message: "Route not found" });
});

app.use(errorHandler);

module.exports = app;
