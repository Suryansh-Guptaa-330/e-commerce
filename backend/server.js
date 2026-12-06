import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import connectDB from './config/db.js';

dotenv.config();

const app = express();

//register middleware
app.use(cors());
app.use(express.json());

app.get('/',(req,res)=>{
    res.send("Backend is running");
})

connectDB();

app.listen(5001, ()=>{
    console.log("server is running on PORT 5001");
})







      








