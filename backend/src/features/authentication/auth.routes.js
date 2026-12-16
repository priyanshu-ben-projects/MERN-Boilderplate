import express from "express";
import authController from "./auth.controller.js";
import asyncHandler from "../../utils/asyncHandler.js";
const router = express.Router()

// Login routes
router.post("/login",asyncHandler(authController.login))
router.get("/google/login",asyncHandler(authController.googleLogin))

// Logout routes
router.get("/logout",asyncHandler(authController.logout))
router.get("/google/logout",asyncHandler(authController.googleLogout))

// Register routes
router.post("/register",asyncHandler(authController.register))
router.post("/google/register",asyncHandler(authController.googleRegister))

// User routes
router.get("/user",asyncHandler(authController.getUser))

export default router;