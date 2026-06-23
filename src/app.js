import express from "express"
import dotenv from "dotenv"
import bodyParser from "body-parser";
import cookieParser from "cookie-parser"
import cors from "cors";
const app=express();
dotenv.config({
    path:"../.env"
})

app.use(cors({
    origin:CORS_ORIGIN,
    methods:["GET", "PUT" , "POST" , "DELETE", "PATCH"],
    Credentials:true,
    allowedHeaders:["Content-Type","Authorization"]
}))

app.use(express.json({limit:"16kb"}))
app.use(express.urlencoded({extended:true,limit:"16kb"}))
app.use(cookieParser());
app.use(express.static("public"))

export default app;