import express from "express"
import cors from "cors"
import dotenv from "dotenv"
import mongoose from "mongoose"
import authRoutes from "./routes/auth.routes.js"
import cookieParser from "cookie-parser"
import userRoutes from "./routes/user.routes.js"
import taskRoutes from "./routes/task.route.js"
import reportRoutes from "./routes/report.route.js"


dotenv.config()
mongoose.connect(process.env.MONGODB_URI).then(()=>{
    console.log("Database is connected")
})
.catch((err)=>{
    console.log(err)
})

const app=express()

//Middleware to handle CORS
app.use(
    cors({
        origin:process.env.FRONTEND_URL || "http://localhost:5173",
        methods:["GET","POST","PUT","DELETE"],
        allowedHeaders:["Content-Type","Authorization"],
    })
)

//Middleware to handle JSON object in req body 
app.use(express.json())

app.use(cookieParser())


app.listen(3000,()=>{
console.log("Server is running on port 3000!")
})


app.use("/api/auth",authRoutes)
app.use("/api/users",userRoutes)
app.use("/api/tasks",taskRoutes)
app.use("/api/reports",reportRoutes)


app.use((err,req,res,next)=>{
    const statusCode=err.statusCode || 500

    const message=err.message || "Internal Server Error"

    res.status(statusCode).json({
        success:false,
        statusCode,
        message,
    })
})