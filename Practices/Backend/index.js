import express from "express";
import mongoose from "mongoose";
import cookieParser from "cookie-parser";
import userRouter from "./Routes/user.js";
import authRouter from "./Routes/auth.js";
import multer from "multer";
import dotenv from "dotenv";
import Image from "./models/UploadModel.js";
dotenv.config();
import fs from "fs"
import path from "path";

const app = express();

const PORT = process.env.PORT || 3001;
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

// FIX 1: Ensure uploads directory exists
const uploadDir = "uploads";
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

// multer set-up for local storage
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/"); //save in upload folder
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    // FIX 3: Prevent duplicate extensions
    const ext = path.extname(file.originalname);
    const nameWithoutExt = path.basename(file.originalname, ext);
    cb(null, nameWithoutExt + '-' + uniqueSuffix + ext) //Unique filename
  }
});

// file validation
const fileFilter = (req, file, cb) => {
  if(file.mimetype.startsWith('image/')){
    cb(null, true);
  } else {
    cb( new Error('only image files are allowed!'), false);
  }
}

const upload = multer({ 
  storage: storage,
  fileFilter: fileFilter,
  limits: {
    fileSize: 5*1024*1024 //5mb
  } 
});

// make upload folder public
app.use("/uploads", express.static("uploads"));

app.use('/api/users', userRouter);
app.use('/api/auth', authRouter);

app.get('/test', (req, res) => {
  res.json({ message: 'Server is working!' });
});

// FIX 4: Add proper error handling for multer
app.post("/local", (req, res) => {
  upload.single("image")(req, res, (err) => {
    if (err instanceof multer.MulterError) {
      if (err.code === 'LIMIT_FILE_SIZE') {
        return res.status(400).json({ success: false, message: 'File too large (max 5MB)' });
      }
      return res.status(400).json({ success: false, message: err.message });
    } else if (err) {
      return res.status(400).json({ success: false, message: err.message });
    }

    if(!req.file) return res.status(400).json({ success: false, message: "No file uploaded" });
    res.json({ success: true, filePath: `/uploads/${req.file.filename}` });
  });
});

// FIX 4 & 5: Add error handling and file cleanup
app.post("/upload/mongo", (req, res) => {
  upload.single("image")(req, res, async (err) => {
    if (err instanceof multer.MulterError) {
      if (err.code === 'LIMIT_FILE_SIZE') {
        return res.status(400).json({ success: false, message: 'File too large (max 5MB)' });
      }
      return res.status(400).json({ success: false, message: err.message });
    } else if (err) {
      return res.status(400).json({ success: false, message: err.message });
    }

    if (!req.file) return res.status(400).json({ success: false, message: "No file uploaded" });

    try {
      const newImage = new Image({
        filename: req.file.originalname,
        contentType: req.file.mimetype,
        data: fs.readFileSync(req.file.path) 
      });

      await newImage.save();
      
      // FIX 5: Clean up uploaded file after saving to MongoDB
      fs.unlinkSync(req.file.path);
      
      res.json({ success: true, id: newImage._id });
    } catch (error) {
      // Clean up file if save fails
      if (fs.existsSync(req.file.path)) {
        fs.unlinkSync(req.file.path);
      }
      res.status(500).json({ success: false, message: "Error saving image to database" });
    }
  });
});

// Get image from MongoDB
app.get("/image/:id", async (req, res) => {
  try {
    const image = await Image.findById(req.params.id);
    if (!image) return res.status(404).json({ success: false, message: "Image not found" });

    // FIX 2: Correct field name
    res.set("Content-Type", image.contentType);
    res.send(image.data);
  } catch (err) {
    res.status(500).json({ success: false, message: "Error fetching image" });
  }
});
// Global error handler
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(err.status || 500).json({ success: false, message: err.message || 'Server error' });
});

mongoose.connect(process.env.MONGODB_URI)
  .then(() => {
    console.log("mongodb connected");
    console.log(`app running on port ${PORT}`);
    app.listen(PORT);
  }).catch((error) => {
    console.error("MongoDB connection error:", error);
    process.exit(1);
});