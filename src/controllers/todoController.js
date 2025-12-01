const Todo = require("../models/Todo");

const getTodoList = async (req, res) => {
  try {
    let todos = await Todo.find({ user: req.userId });
    res.status(200).send({ todos: todos });
  } catch (error) {
    console.log(error);
    res.status(500).send({ message: "Internal Server Error" });
  }
};

const getTodoById = async (req, res) => {
  const { id } = req.params;

  try {
    const todo = await Todo.findOne({ _id: id, user: req.userId });

    if (!todo) {
      res.status(404).send({ message: "item not found" });
      return;
    }
    res.status(200).send({ todo: todo });
  } catch (error) {
    console.log(error);
    res.status(500).send({ message: "Internal Server Error" });
    return;
  }
};

const updateTodoById = async (req, res) => {
  const { id } = req.params;
  const { task, completed } = req.body;

  if (task) {
    if (!isNoneEmptyString(res, task)) return;
    if (!(await isDuplicate(req, res, task, id))) return;
  }

  if (completed != undefined && typeof completed != "boolean") {
    res.status(400).send({ message: "completed type must be boolean" });
    return;
  }

  try {
    const todo = await Todo.findOneAndUpdate(
      { _id: id, user: req.userId },
      { task, completed },
      { new: true }
    );
    if (!todo) {
      res.status(404).send({ message: "item not found" });
      return;
    }
    res.status(200).send({ todo: todo });
  } catch (error) {
    console.log(error);
    res.status(500).send({ message: "Internal Server Error" });
  }
};

const deleteTodoById = async (req, res) => {
  const { id } = req.params;

  try {
    const deletedTodo = await Todo.findOneAndDelete({
      _id: id,
      user: req.userId,
    });

    if (!deletedTodo) {
      res.status(404).send({ message: "item not found" });
      return;
    }

    res.status(200).send({ message: "todo deleted" });
  } catch (error) {
    console.log(error);
    res.status(500).send({ message: "Internal Server Error" });
  }
};

const makeNewTodo = async (req, res) => {
  const { task } = req.body;

  if (!(await isTaskStringValid(req, res, task))) return;

  const newTask = new Todo({
    // id: todos.length + 1,
    task: task.trim(),
    user: req.userId,
  });

  try {
    await newTask.save();
    res.status(201).send({ message: "task created", todo: newTask });
  } catch (error) {
    console.log(error);
    res.status(500).send({ message: "Internal Server Error" });
  }
};

const isTaskStringValid = async (req, res, task) => {
  if (!isNoneEmptyString(res, task)) return null;

  if (!(await isDuplicate(req, res, task))) return null;

  return task;
};

const isDuplicate = async (req, res, task, excludeId = null) => {
  const query = { task: task.trim(), user: req.userId };
  if (excludeId) {
    query._id = { $ne: excludeId };
  }
  const count = await Todo.countDocuments(query);
  if (count > 0) {
    res.status(409).send({ message: "item already exists" });
    return null;
  }
  return task;
};

const isNoneEmptyString = (res, task) => {
  if (typeof task != "string" || task.trim().length == 0) {
    res
      .status(400)
      .send({ message: "Task is required and must be a non-empty string" });
    return null;
  }
  return task;
};

module.exports = {
  makeNewTodo,
  deleteTodoById,
  updateTodoById,
  getTodoById,
  getTodoList,
};
