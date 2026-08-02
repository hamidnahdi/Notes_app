import express from "express"
import connectDB from "./config/db.js";
import dotenv from "dotenv";
import path from"path"
import cookieParser from "cookie-parser";
import userRoutes from "../backend/routes/userRoutes.js"
import noteRoutes from "../backend/routes/noteRoutes.js"
dotenv.config()
connectDB()

const app = express()

app.use(express.json())
app.use(express.urlencoded({extended: true}))
app.use(cookieParser())

const PORT =process.env.PORT || 3000

app.use('/api/v1/users', userRoutes)
app.use('/api/v1/notes',noteRoutes)

app.listen(PORT, ()=> console.log(`server is running on port ${PORT}`))