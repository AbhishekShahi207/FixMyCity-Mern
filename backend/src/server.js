import express from "express"
import dotenv from "dotenv"
import connectDB from "./config/db.js"
dotenv.config({quiet:true})
const app= express()
const PORT =process.env.PORT || 3001


// middleware
app.use(express.json());

app.get("/",(req,res)=>{
    res.send("Hii")

})

connectDB()
app.listen(PORT,()=>{

    console.log(`Server is Runing on Port: ${PORT}`)
})