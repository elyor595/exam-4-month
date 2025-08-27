const { read_file, write_file } = require("../fs/Systeam");
const uuid = require("uuid");

const getAllTodos = async (req, res) => {
    try{
        const todos = read_file("todos.json")

        res.status(200).json(todos)
    }catch(error){
        res.status(500).json({message: error.message})
    }
}

const addTodo = async (req, res) => {
    try{
        const {text} = req.body
        const todos = read_file("todos.json")


        todos.push({
            id: uuid.v4(),
            text,
            createById: req.user.id
        })  
        
        write_file("todos.json", todos)
        res.status(201).json({message: "Added new todo"})

    }catch(error){
        res.status(500).json({message: error.message})
    }
}
const getOneTodo = async (req, res) => {
    try{
        const {id} = req.params
        const todos = read_file("todos.json")

        const foundedTodos = todos.find((item) => item.id === id)
        if (!foundedTodos) {
            res.status(404).json({message: "Todo not found"})
        }

        res.status(200).json(foundedTodos)

    }catch(error){
        res.status(500).json({message: error.message})
    }
}

const updateTodo = async (req, res) => {
    try{
        const {text} = req.body
        const todos = read_file("todos.json")

        const foundedTodos = todos.find((item) => item.id === req.params.id)
        if (!foundedTodos) {
            res.status(404).json({message: "Todo not found"})
        }

        if (foundedTodos.createById !== req.user.id) {
           return  res.status(403).json({message: "Siz egasi emassiz"})
        }

        todos.forEach((item) => {
            if (item.id === req.params.id) {
                item.text = text ? text : item.text
            }
        })
        
        write_file("todos.json", todos)
        res.status(201).json({message: "Updated todo"})

    }catch(error){
        res.status(500).json({message: error.message})
    }
}

const deleteTodo = async (req, res) => {
    try{
        const todos = read_file("todos.json")

        const foundedTodos = todos.find((item) => item.id === req.params.id)
        if (!foundedTodos) {
            res.status(404).json({message: "Todo not found"})
        }

        if (foundedTodos.createById !== req.user.id) {
           return  res.status(403).json({message: "Siz egasi emassiz"})
        }


        todos.forEach((item, idx) => {
            if (item.id === req.params.id) {
                todos.splice(idx, 1)
            }
        })
        write_file("todos.json", todos)
        res.status(201).json({message: "Deleted todo"})
    }catch(error){
        res.status(500).json({message: error.message})
    }
}

module.exports = {
    getAllTodos,
    addTodo,
    getOneTodo,
    updateTodo,
    deleteTodo
}