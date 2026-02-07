import express from "express";
const authRouter = express.Router();
import AuthUser from "../models/AuthModel.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import authMiddleware from "../middleware/auth.js";

authRouter.post('/register', async (req, res) => {
    try {
        const { name, email, password, age } = req.body;
        if (!name || !email || !password) {
            return res.status(400).json({
                success: false,
                message: "Name, email, and password are required"
            });
        }

        // unique
        const existingUser = await AuthUser.findOne({ email });
        if (existingUser) {
            return res.status(400).json({
                success: false,
                message: "Email already exists"
            });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const user = new AuthUser({
            name,
            email,
            password: hashedPassword,
            age
        });

        await user.save();
        res.status(201).json({
            success: true,
            data: user,
            message: "User created successfully"
        });
    }
    catch (error) {
        console.error("Error in register:", error);
        res.status(500).json({
            success: false,
            message: "Internal server error"
        });
    }
});

authRouter.post('/login', async (req, res) => {
    try {
        const { email, password } = req.body;
        if (!email || !password) {
            return res.status(400).json({
                success: false,
                message: "Email and password are required"
            });
        }

        const existingUser = await AuthUser.findOne({ email });
        if (!existingUser) {
            return res.status(401).json({
                success: false,
                message: "Invalid email or password"
            });
        }

        const validatePassword = await bcrypt.compare(password, existingUser.password);
        if (!validatePassword) {
            return res.status(401).json({
                success: false,
                message: "Invalid email or password"
            });
        }

        const payload = { id: existingUser._id, email: existingUser.email };
        const token = jwt.sign(
            payload,
            process.env.JWT_SECRET,
            { expiresIn: "1h" }
        );

        // Set the token as a cookie
        res.cookie('token', token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production', // Use secure cookies in production
            sameSite: 'strict',
            maxAge: 3600000 // 1 hour in milliseconds
        });

        res.status(200).json({
            success: true,
            token,
            message: "Login successful",
            user: { id: existingUser._id, name: existingUser.name, email: existingUser.email }
        });
    }
    catch (error) {
        console.error("Error in login:", error);
        res.status(500).json({
            success: false,
            message: "Internal server error"
        });
    }
});

// Get current user profile
authRouter.get('/me', authMiddleware, async (req, res) => {
    try {
        const user = await AuthUser.findById(req.user.id).select('-password');
        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }
        res.json({
            success: true,
            data: user
        });
    } catch (error) {
        console.error("Error in get profile:", error);
        res.status(500).json({
            success: false,
            message: "Internal server error"
        });
    }
});

authRouter.get('/me', authMiddleware, async (req, res) => {
    try {
        const user = await AuthUser.findById(req.user.id).select("-password");
        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }
        res.status(200).json({ success: true, user });
    }
    catch (error) {
        console.error("Error in get user /me:", error);
        res.status(500).json({
            success: false,
            message: "Internal server error"
        });
    }
});
export default authRouter;