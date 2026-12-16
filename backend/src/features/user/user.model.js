import mongoose from "mongoose" 

const userSchema = new mongoose.Schema({
    username: {
        type: String,
        required: [true, "Name is required"],
        trim: true
    },
    email: {
        type: String,
        required: [true, "Email is required"],
        unique: true,
        lowercase: true,
        trim: true
    },
    password: {
        type: String,
        required: [true, "Password is required"],
        select: false
    },
    profilePicture:{
        type: String,
        default: "https://via.placeholder.com/150",
        required:false
    }
})

const userModel = mongoose.model("User", userSchema)
export default userModel

