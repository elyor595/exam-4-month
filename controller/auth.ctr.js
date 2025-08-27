const { read_file, write_file } = require("../fs/Systeam");
const uuid = require("uuid");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const register = async (req, res) => {
    try{
        const {username, email, password} = req.body

        const users = read_file("auth.json")

        const foundUsers = users.find((item) => item.email === email)
        if (foundUsers) {
           return res.status(400).json({message: "User alredy exists"})
        }

        const passwords = await bcrypt.hash(password, 8)
        users.push({
            id: uuid.v4(),
            username,
            email,
            role: "user",
            password: passwords
        })

        write_file("auth.json", users)
        res.status(201).json({message: "Registered"})

    }catch(error){
        res.status(500).json({message: error.message})
    }
}

const login = async (req, res) => {
    try{
        const {email, password} = req.body

        const users = read_file("auth.json")

        const foundUsers = users.find((item) => item.email === email)
        if (!foundUsers) {
           return res.status(400).json({message: "User not found"})
        }

        const decode = await bcrypt.compare(password, foundUsers.password)

        if (decode) {
            const c = {id: foundUsers.id, email: foundUsers.email, role: foundUsers.role}
            const token = jwt.sign(c, process.env.SEKRET_KEY, {expiresIn: "1d"})

            res.status(201).json({message: "Success", token})
        }else{
           return res.status(401).json({message: "Invalid password"})
        }
        
    }catch(error){
        res.status(500).json({message: error.message})
    }
}


module.exports = {
    register,
    login
}