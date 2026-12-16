import bcrypt from "bcrypt";
import jwt from "jsonwebtoken"
import userModel from "../user/user.model.js";


const authController = {
    /** 
     *  @path /api/auth/login
     *  @desc Login using session based authentication,requires email and password as body
     *  @access public
     */
    login: (req, res) => {
        res.status(200).json({
            msg:"User successfully logged in."
        });
    },


    /**
     *  @path /api/auth/google/login
     *  @desc Login using Google OAuth2
     *  @access public
     */
    googleLogin: (req, res) => {
        res.send("Google Login");
    },


    /**
     *  @path /api/auth/logout
     *  @desc Logout user,clears session and blackList user token.  
     *  @access public
     */
    logout: (req, res) => {
        res.send("Logout");
    },

    /**
     *  @path /api/auth/google/logout
     *  @desc Logout user from Google OAuth2
     *  @access private
     */
    googleLogout: (req, res) => {
        res.send("Google Logout");
    },


    /**
     *  @path /api/auth/register
     *  @desc Register user, requires name, email, and password as body
     *  @access public
     */
    register: async (req, res) => {
        const { name, email, password } = req.body;

        if(!name.trim() || !email.trim() || !password.trim()) {
            return res.status(400).json({
                success: false,
                msg:"All fields are required"
            });
        }

        const normalizedEmail = email.toLowerCase().trim();
        const hashedPassword = await bcrypt.hash(password, 10);

        const newUser = await userModel.create({
                name,
                email: normalizedEmail,
                password: hashedPassword
            });
            
        // Generate token
        const token = jwt.sign({ id: newUser._id }, process.env.JWT_SECRET, { expiresIn: "1h" });


        // Set secure cookie
        setCookie(res, "token", token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            maxAge: 60 * 60 * 1000 // 1 hour
        });


        res.status(200).json({
            success: true,
            msg: "User registered successfully",
            user:{
                _id: newUser._id,
                name: newUser.name,
                email: newUser.email
            }
        });

    },
    

    /**
     *  @path /api/auth/google/register
     *  @desc Register user using Google OAuth2
     *  @access public
     */
    googleRegister: (req, res) => {
        res.send("Google Register");
    },


    /**
     *  @path /api/auth/user
     *  @desc Get current user data using session
     *  @access private
     */
    getUser: (req, res) => {
        res.send("Get User");
    },
};

export default authController;
