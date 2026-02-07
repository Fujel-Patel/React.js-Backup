import multer from "multer";
import path from "path";

// multer set-up for local storage
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/"); //save in upload folder
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname)); //Unique filename
  }
});

const upload = multer({ storage });

export default upload;
