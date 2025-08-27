const express = require("express")
const cors = require("cors")
require("dotenv").config()
const authRouter = require("./router/auth.routes")
const todoRouter = require("./router/todos.routes")

const app = express()
const PORT = process.env.PORT || 3000
app.use(cors())
app.use(express.json())

//router
app.use(authRouter)
app.use(todoRouter)

app.listen(PORT, () => {
    console.log("Server is running at: " + PORT);
})