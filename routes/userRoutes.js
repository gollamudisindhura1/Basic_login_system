const express = require("express")

const jwt = require("jsonwebtoken")
const User = require("../models/User")

const router = express.Router()

// REGISTER
// POST /api/users/register

router.post("/register", async (req, res)=>{
    try{
        const {username, email, password} = req.body;

        //Check if the user is already exists
        const existingUser = await User.findOne({email})
        if(existingUser){
            return res.status(400).json({message:"User already"})
        }
        // Create User

        const User = await User.create({username, email, password})

        // Exclude password from response

        const useResponse ={
            _id: user._id,
            username: user.username,
            email: user.email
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