const express = require("express");
const router = express.Router();
const todoController = require("../controllers/todoController");

router.get("/", todoController.getTodoList);

router.get("/:id", todoController.getTodoById);

router.put("/:id", todoController.updateTodoById);

router.delete("/:id", todoController.deleteTodoById);

router.post("/", todoController.makeNewTodo);

module.exports = router;
