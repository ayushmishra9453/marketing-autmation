import dotenv from "dotenv";
dotenv.config({
    path:'../.env'
})
export default {
    port:process.env.PORT||5000,
    CORS_ORIGIN:process.env.CORS_ORIGIN
}