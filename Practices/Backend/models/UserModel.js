import mongoose from "mongoose";

const UserSchema = mongoose.Schema({
    name: { type: String, required: true, trim: true, minlength: 2},
    email: { type: String, required: true, unique: true, trim: true },
    age: { type: Number, min: 0, max: 120 }
}, { timestamps: true });

const User = mongoose.model("User", UserSchema);
export default User;