const express = require("express")

const jwt = require("jsonwebtoken")
const User = require("../models/User")

const router = express.Router()

// REGISTER
// POST /api/users/register

router.post("/register", async (req, res)=>{
    try{
        const {username, email, password} = req.body;
        if (!username || !email || !password) {
            return res.status(400).json({ message: "All fields are required" });
        }

        //Check if the user is already exists
        const existingUser = await User.findOne({email})
        if(existingUser){
            return res.status(400).json({message:"User already exists"})
        }
        // Create User

        const newUser = await User.create({username, email, password})

        // Exclude password from response

        const userResponse ={
            _id: newUser._id,
            username: newUser.username,
            email: newUser.email
        }
        res.status(201).json(userResponse)
    }catch(error){
        res.status(500).json({error: error.message})

    }
})

// LOGIN
//POST /api/users/login

router.post("/login", async (req, res)=>{
    try{

    const {email, password} = req.body
    if (!email || !password) {
            return res.status(400).json({ message: "Email and password required" });
        }

    //find user

    const user = await User.findOne({email})
    if(!user){
        return res.status(400).json({message: "Incorrect email or password"})
    }
    // Check password
    const correctPwd = await user.isCorrectPassword(password)
    if(!correctPwd){
        res.status(400).json({message: "Incorrect email or password"})
    }
    // Create Token 

    const token = jwt.sign({
        data: {
            _id : user._id,
            username : user.username
        },
    }, process.env.JWT_SECRET,{expiresIn: "1h"})

    res.json({
        token,
        user: {
            _id: user._id,
        username: user.username,
        email: user.email,

        }
    })
    
    }catch(error){
       res.status(500).json({ error: error.message })
    }
})
module.exports = router