import express, { Router } from "express";
import User from "../models/UserModel.js";
import mongoose from "mongoose";
const userRouter = express.Router();

// create user
userRouter.post('/', async (req, res) => {
    try {
        const { name, email, age } = req.body;

        if (!name || !email) {
            return res.status(400).json({
                success: false,
                message: "Name and email are required"
            });
        }

        // user exist?
        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(400).json({
                success: false,
                message: "Email already exists"
            });
        }

        const user = new User({
            name,
            email,
            age
        });
        await user.save();
        res.status(201).json({
            success: true,
            data: user,
            message: "New user created successfully"
        });
    }
    catch (error) {
        console.error("Error in creating user:", error);
        res.status(500).json({
            success: false,
            message: "Internal server error"
        });
    }
});

// get user by id
userRouter.get('/:id', async (req, res) => {
    try {
        const { id } = req.params;
        if (!mongoose.isValidObjectId(id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid user ID"
            });
        }

        const user = await User.findById(id);
        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }

        res.status(200).json({
            success: true,
            data: user
        });
    }
    catch (error) {
        console.error("Error in getting user:", error);
        res.status(500).json({
            success: false,
            message: "Internal server error"
        });
    }
});

// update user
userRouter.patch('/:id', async (req, res) => {
    try {
        const { id } = req.params;
        if (!mongoose.isValidObjectId(id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid user ID"
            });
        }

        const { name, email, age } = req.body;
        const existingUser = await User.findById(id);
        if (!existingUser) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }

        const updatedUser = await User.findByIdAndUpdate(id, { name, email, age }, { new: true });

        if (!updatedUser) {
            return res.status(400).json({
                success: false,
                message: "User update failed"
            });
        }

        res.status(200).json({
            success: true,
            data: updatedUser,
            message: "User updated successfully"
        });
    }
    catch (error) {
        console.error("Error in updating user:", error);
        res.status(500).json({
            success: false,
            message: "Internal server error"
        });
    }
});

// delete user
userRouter.delete('/:id', async (req, res) => {
    try {
        const { id } = req.params;
        if (!mongoose.isValidObjectId(id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid user ID"
            });
        }

        const user = await User.findByIdAndDelete(id);
        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "User deleted successfully"
        });
    }
    catch (error) {
        console.error("Error in deleting user:", error);
        res.status(500).json({
            success: false,
            message: "Internal server error"
        });
    }
});

// Read all users (with optional pagination & search)
userRouter.get('/', async (req, res, next) => {
  try {
    const { page = 1, limit = 20, q } = req.query;
    const filter = q ? { $or: [{ name: { $regex: q, $options: 'i' } }, { email: { $regex: q, $options: 'i' } }] } : {};
    const skip = (parseInt(page) - 1) * parseInt(limit);

    const [total, users] = await Promise.all([
      User.countDocuments(filter),
      User.find(filter).skip(skip).limit(parseInt(limit)).sort({ createdAt: -1 })
    ]);

    res.json({ success: true, total, page: parseInt(page), limit: parseInt(limit), data: users });
  } catch (err) {
    next(err);
  }
});
export default userRouter;
