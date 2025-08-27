const {Router} = require("express")
const { getAllTodos, getOneTodo, addTodo, updateTodo, deleteTodo } = require("../controller/todos.ctr")
const adminChecker = require("../middleware/adminChecker")

const todoRouter = Router()

todoRouter.get("/get_all_todos", getAllTodos)
todoRouter.get("/get_one_todo/:id", getOneTodo)
todoRouter.post("/add_todo",adminChecker, addTodo)
todoRouter.put("/update_todo/:id", adminChecker, updateTodo)
todoRouter.delete("/delete_todo/:id", adminChecker, deleteTodo)

module.exports = todoRouter