const express = require('express')
const {chats} = require("./data/data")
const colors = require('colors')
const dotenv = require("dotenv")
const userRoutes = require('./routes/userRoutes')
const { connectDB } = require('./config/db')
dotenv.config()

connectDB()
const app = express()
app.use(express.json())
app.get('/',(req,res)=> {
res.send("APi HIT")
})

app.use('/api/user', userRoutes)
app.use(notFound)
app.use(errorHandler)

const PORT = process.env.PORT || 4000;
app.listen(PORT, console.log(`server started on ${PORT} `.blue.bold))

