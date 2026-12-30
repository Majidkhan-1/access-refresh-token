import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    name:{
        type:String,
        required:true,
        minlength:[3,"Name must be atleast 3 characters"],
        maxlength:[50,"Name must be atmost 3 characters"],
    },
    email:{
        type:String,
        required:true,
        unique:true,
        match: /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    },
    password:{
        type:String,
        required:true,
    },
    refreshToken:{
        type:String
    }
});

const userModel = mongoose.model("users",userSchema);

export default userModel;