import express from "express";
import {
    login,
    signup,
    forgotPassword,
    resetPassword,
    verifyEmail,
    resendVerificationEmail,
} from "../controllers/authController.js";

const router = express.Router();

router.post("/signup", signup);
router.post("/login", login);

router.post("/forgot-password", forgotPassword);
router.put("/reset-password/:token", resetPassword);
router.put("/verify-email/:token", verifyEmail);
router.post("/resend-verification", resendVerificationEmail);

export default router;