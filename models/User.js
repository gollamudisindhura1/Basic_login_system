const mongoose = require("mongoose")

const bcrypt = require("bcrypt")

const userSchema = new mongoose.Schema({
    username :{
        type: String,
        required: true,
        trim: true,
        message: "Username is Required!"
    },
    email: {
        type: String,
        required: true,
        unique: true,
        match: [/.+@.+\..+/, "Must be a valid email"],
    },
    password: {
        type: String,
        required: true,
        minlength: 8
    },
})

// Hash password before saving

userSchema.pre("save", async function(next){
    if(this.isNew || this.isModified("password")){
        this.password = await bcrypt.hash(this.password, 10)
    }
    next();
})

// compare passwords

userSchema.methods.isCorrectPassword = async function (password) {
    return bcrypt.compare(password, this.password)
    
}

module.exports = mongoose.model("User", userSchema)
