const express = require("express");
const todoRouter = require("./routes/todoRoutes");

app = express();
app.use(express.json());

// Routes
app.use("/todos", todoRouter);

app.get("/", (req, res) => {
  res.send("hello world");
});

module.exports = app;
