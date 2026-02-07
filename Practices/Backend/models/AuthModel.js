import mongoose from "mongoose";

const AuthShcema = new mongoose.Schema({
    name:{
        type: String,
        required: [true, "name are required"],
        trim: true
    },
    email:{
        type: String,
        unique: true,
        required: [true, "email are required"],
        trim: true
    },
    password:{
        type: String,
        required: [true, "password are required"],
        trim: true
    },
    age:{
        type: Number,
        min: 0,
        max: 120
    }
});

const AuthUser = mongoose.model('AuthUser', AuthShcema);
export default AuthUser;