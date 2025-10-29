const bcrypt = require("bcrypt")
const jwt = require("jsonwebtoken")
const User = require("../models/users")
const login = async(req, res )=>{
    const{username, password} = req.body
    if(!username || !password)
        return res.status(400).json({message: "All fields required"})
    
    const foundUser = await User.findOne({username}).lean()
    if(!foundUser)
        return res.status(401).json({message: "Unathourized"})
    
    const match = await bcrypt.compare(password, foundUser.password)
    if(!match)
        return res.status(409).json({message: "Username or password wrong"})
    
    const userInfo = {
        id: foundUser._id,
        username: foundUser.username,
        name: foundUser.name,
        email: foundUser.email,
        favorites: foundUser.favorites
    }
    const accessToken = jwt.sign(userInfo, process.env.ACCESS_TOKEN_SECRET)

    res.json({message: `Hello user ${username}`, token: accessToken})
}

const register = async(req, res )=>{
    const{username, password, name, email} = req.body
    if(!username || !password || !name || !email)
        return res.status(400).json({message: "All fields required"})
    
    const duplicateUser = await User.findOne({username}).lean()
    if(duplicateUser)
        return res.status(409).json({message: "Duplicate name"})
    
    const hashPassword = await bcrypt.hash(password, 10) 
    const user = await User.create({username, password: hashPassword, name, email, favorites:[]})
    if(!user)
        return res.status(400).json({message: "Bad request"})
   
    const userInfo = {
        id: user._id,
        username: user.username,
        name: user.name,
        email: user.email,
        favorites: user.favorites
    }
    const accessToken = jwt.sign(userInfo, process.env.ACCESS_TOKEN_SECRET)

    res.json({message: `User ${username} created`, token: accessToken})
}

module.exports = {login, register}