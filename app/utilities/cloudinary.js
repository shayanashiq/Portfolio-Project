
import { v2 as cloudinary } from "cloudinary";

cloudinary.config({
    cludinary_URL: process.env.CLOUDINARY_URL,
    secure: true
});

export default cloudinary
