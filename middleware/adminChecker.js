const jwt = require("jsonwebtoken");

module.exports = function adminChecker (req, res, next) {
    try{
        const token = req.headers.authorization

        if (!token) {
          return  res.status(401).json({message: "Token not found"})
        }

        const bearer = token.split(" ")[0]
        const accessToken = token.split(" ")[1]

        if (bearer !== "Bearer" || !accessToken) {
            return res.status(401).json({message: "Invalid bearer or invalid access token"})
        }

        const decode = jwt.verify(accessToken, process.env.SEKRET_KEY)
        req.user = decode
        
        next()
        
    }catch(error){
        res.status(500).json({message: error.message})
    }
}