const express = require("express")
require("dotenv").config()

const connectDB = require("./db/connection")
const userRoutes = require("./routes/userRoutes")

const app = express()
const PORT = process.env.PORT || 3001

//Connect to DB
connectDB()

// Middleware
app.use(express.json())
app.use(express.urlencoded())

//Routes

app.use("/api/users", userRoutes)
app.get('/', (req, res) => {
  res.send(`
    <h1>Basic Login API is running!</h1>
    <p>Use Postman to test:</p>
    <ul>
      <li>POST /api/users/register</li>
      <li>POST /api/users/login</li>
    </ul>
  `);
});


app.listen(PORT, ()=>{
    console.log(`Server running on http://localhost:${PORT}`);
})