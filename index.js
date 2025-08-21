import express from 'express';
import mongoose, { Schema, Types } from 'mongoose';
import cors from 'cors';
import dotenv from 'dotenv';
dotenv.config();

const app = express();

const PORT=process.env.PORT || 5000;


app.use(cors());
app.use(express.json());

mongoose.connect(process.env.MONGO_URI)
.then(()=>{
    console.log("Connected to mongo db")
})
.catch((err)=>{
    console.log("Error connecting to mongo db", err);
});

const userSchema=new mongoose.Schema({
    name:{
        type:String,
        required:true
    },
    email:{
        type:String,
        required:true,
        unique:true
    },
    password:{
        type:String,
        required:true
    },
    boards: [{
        type: Schema.Types.ObjectId,
        ref: 'Board'
    }]
}, { timestamps: true });
const User = mongoose.model('User', userSchema);

const boardSchema = new Schema({
    title: {
        type: String,
        required: true,
    },
    owner: {
        type: Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    members: [{
        type: Schema.Types.ObjectId,
        ref: 'User'
    }],
    lists: [{
        type: Schema.Types.ObjectId,
        ref: 'List'
    }]
}, {
    timestamps: true
});

const Board = mongoose.model('Board', boardSchema);

export default {User,Board};

app.listen(PORT,()=>{
    console.log(`Server is running on port ${PORT}`);
})