import mongoose, { Schema, model }  from 'mongoose';

const userSchema = new Schema({
    name: {
        type: String,
        required: true,
    },
    email: {
        type: String,
        required: true,
        unique: true,
    },
    password: {
        type: String,
        required: true,
    },
    isAdmin: {
        type: Boolean,
        required: true,
        default: false,
    },
     isGoogleAuth: {
        type: Boolean,
        default: false
    },
    CreatedAt:{
        type:Date,
        default:Date.now
    }
});

const User = mongoose.models.User || mongoose.model("User", userSchema);

export default User;