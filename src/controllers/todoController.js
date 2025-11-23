const todos = [
  {
    id: 1,
    task: "Buy groceries",
    completed: false,
  },
  {
    id: 2,
    task: "go to the gym",
    completed: false,
  },
];

const getTodoList = (req, res) => {
  res.status(200).send({ todos: todos });
};

const getTodoById = (req, res) => {
  const { id } = req.params;

  const todo = todos.find((element) => element.id == id);

  if (!todo) {
    res.status(404).send({ message: "item not found" });
    return;
  }
  res.status(200).send({ todo: todo });
};

const updateTodoById = (req, res) => {
  const { id } = req.params;
  const todo = todos.find((element) => element.id == id);

  if (!todo) {
    res.status(404).send({ message: "item not found" });
    return;
  }

  const { task, completed } = req.body;

  if (task) {
    if (!isNoneEmptyString(res, task)) return;
    if (!isDuplicate(res, task, id)) return;
    todo.task = task;
  }

  if (completed != undefined) {
    if (typeof completed != "boolean") {
      res.status(400).send({ message: "completed type must be boolean" });
      return;
    }

    todo.completed = completed;
  }

  res.status(200).send({ todo: todo });
};

const deleteTodoById = (req, res) => {
  const { id } = req.params;

  const todoIndex = todos.findIndex((element) => element.id == id);

  if (todoIndex < 0) {
    res.status(404).send({ message: "item not found" });
    return;
  }

  // delete todos[todoIndex];
  todos.splice(todoIndex, 1);
  res.status(200).send({ message: "todo deleted" });
};

const makeNewTodo = (req, res) => {
  const { task } = req.body;

  if (!isTaskStringValid(res, task)) return;

  const new_task = {
    // id: todos.length + 1,
    id: todos.length > 0 ? Math.max(...todos.map((todo) => todo.id)) + 1 : 1,
    task: task.trim(),
    completed: false,
  };

  todos.push(new_task);

  res.status(201).send({ message: "task created" });
};

const isTaskStringValid = (res, task) => {
  if (!isNoneEmptyString(res, task)) return null;

  if (!isDuplicate(res, task)) return null;

  return task;
};

const isDuplicate = (res, task, excludeId = null) => {
  if (
    todos.filter(
      (element) =>
        element.task.trim().toLowerCase() === task.trim().toLowerCase() &&
        element.id != excludeId
    ).length >= 1
  ) {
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
