import mongoose from "mongoose";

const ImageSchema = new mongoose.Schema({
    __filename: String,
    content_type: String,
    data: Buffer,
    uploadAt: { type: Date, default: Date.now}
});

const Image = mongoose.model("Upload", ImageSchema);
export default Image;