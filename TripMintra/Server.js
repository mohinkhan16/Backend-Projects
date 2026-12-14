import express from "express"
import HttpError from "./middleware/HttpError";
import ConnectDB from "./config/db";
import dotenv from "dotenv";
dotenv.config({path:"./.env"});

const app = express();
app.use(express.json())

app.get("/",(req,res)=>{
    res.json("hello from server");
})

app.use((req,res,next)=>{
    next(new HttpError("request route not found"));
})

app.use((Error,req,res,next)=>{
    if(req.headerSent){
        return next(Error);
    }
    res
    .status(Error.StatusCode || 500)
    .json({message :Error.message || "internal server error"});
})

const port = 5000;

async function StartServer() {
    try {
        const connect = await connectDB();

        if(!connect){
            console.log("Databse connected to failed");
        }

        app.listen(port,(err)=>{
            if(err){
                return console.log(err.message);
            }
            console.log(`server running on port ${port}`);
        });
    } catch (error) {
        console.log(error.message);
        process.exit(1)
    }
}

StartServer();