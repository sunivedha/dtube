import User from "../models/users.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import crypto from "crypto";
import sendEmail from "../utils/sendEmail.js";


export const signup = async (req, res) => {

    try {

        const { name, email, password } = req.body;

        const existingUser = await User.findOne({ email });

        if (existingUser) {
            return res.status(400).json({
                message: "Email already exists",
            });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const verificationToken = crypto.randomBytes(32).toString("hex");

        const hashedVerificationToken = crypto
            .createHash("sha256")
            .update(verificationToken)
            .digest("hex");

        const user = new User({
            name,
            email,
            password: hashedPassword,
            verificationToken: hashedVerificationToken,
            verificationTokenExpire: Date.now() + 24 * 60 * 60 * 1000,
        });

        await user.save();

        const verificationUrl = `${process.env.FRONTEND_URL}/verify-email/${verificationToken}`;

        await sendEmail({
            email: user.email,
            subject: "Verify Your DTube Account",
            html: `
                <h2>Welcome to DTube!</h2>

                <p>Click the link below to verify your email.</p>

                <a href="${verificationUrl}">
                    Verify Email
                </a>

                <p>This link expires in 24 hours.</p>
            `,
        });

        res.status(201).json({
            message: "Account created. Please check your email to verify your account.",
        });

    } catch (error) {

        res.status(500).json({
            message: error.message,
        });

    }

};
export const login = async (req, res) => {
    try {

        const { email, password } = req.body;

        const user = await User.findOne({ email });

        if (!user) {
            return res.status(400).json({
                message: "Invalid email or password"
            });
        }

        const isMatch = await bcrypt.compare(password, user.password);

        if (!isMatch) {
            return res.status(400).json({
                message: "Invalid email or password"
            });
        }

       
        if (!user.isVerified) {
            return res.status(403).json({
                message: "Please verify your email before logging in."
            });
        }

        const token = jwt.sign(
            {
                id: user._id,
                name: user.name,
                role: user.role,
            },
            process.env.DTUBE_CONSTELLATION_Conspiracy_SECRET,
            { expiresIn: "7d" }
        );

        res.status(200).json({
            message: "Login successful",
            token
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};
export const forgotPassword = async (req, res) => {

    try {

        const { email } = req.body;

        const user = await User.findOne({ email });

        if (!user) {
            return res.status(404).json({
                message: "User not found",
            });
        }

        const resetToken = crypto.randomBytes(32).toString("hex");

        user.resetPasswordToken = crypto
            .createHash("sha256")
            .update(resetToken)
            .digest("hex");

        user.resetPasswordExpire = Date.now() + 15 * 60 * 1000;

        await user.save();

        const resetUrl = `${process.env.FRONTEND_URL}/reset-password/${resetToken}`;

        await sendEmail({
            email: user.email,
            subject: "Reset Your DTube Password",
            html: `
                <h2>DTube Password Reset</h2>

                <p>You requested a password reset.</p>

                <p>
                    <a href="${resetUrl}">
                        Click here to reset your password
                    </a>
                </p>

                <p>This link expires in 15 minutes.</p>
            `,
        });

        res.json({
            message: "Password reset email sent",
        });

    } catch (error) {

        res.status(500).json({
            message: error.message,
        });

    }

};

export const resetPassword = async (req, res) => {

    try {

        const hashedToken = crypto
            .createHash("sha256")
            .update(req.params.token)
            .digest("hex");

        const user = await User.findOne({
            resetPasswordToken: hashedToken,
            resetPasswordExpire: {
                $gt: Date.now(),
            },
        });

        if (!user) {
            return res.status(400).json({
                message: "Invalid or expired token",
            });
        }

        user.password = await bcrypt.hash(req.body.password, 10);

        user.resetPasswordToken = undefined;
        user.resetPasswordExpire = undefined;

        await user.save();

        res.json({
            message: "Password reset successful",
        });

    } catch (error) {

        res.status(500).json({
            message: error.message,
        });

    }

};
export const verifyEmail = async (req, res) => {

    try {

        const hashedToken = crypto
            .createHash("sha256")
            .update(req.params.token)
            .digest("hex");

        const user = await User.findOne({
            verificationToken: hashedToken,
            verificationTokenExpire: {
                $gt: Date.now(),
            },
        });

        if (!user) {

            return res.status(400).json({
                message: "Invalid or expired verification link",
            });

        }

        user.isVerified = true;
        user.verificationToken = undefined;
        user.verificationTokenExpire = undefined;

        await user.save();

        res.json({
            message: "Email verified successfully",
        });

    } catch (error) {

        res.status(500).json({
            message: error.message,
        });

    }

};
export const resendVerificationEmail = async (req, res) => {

    try {

        const { email } = req.body;

        const user = await User.findOne({ email });

        if (!user) {
            return res.status(404).json({
                message: "User not found",
            });
        }

        if (user.isVerified) {
            return res.status(400).json({
                message: "User is already verified",
            });
        }

        const crypto = await import("crypto");

        const token = crypto.randomBytes(32).toString("hex");

        const hashedToken = crypto
            .createHash("sha256")
            .update(token)
            .digest("hex");

        user.verificationToken = hashedToken;
        user.verificationTokenExpire = Date.now() + 24 * 60 * 60 * 1000;

        await user.save();

        const verificationUrl = `${process.env.FRONTEND_URL}/verify-email/${token}`;

        await sendEmail({
            email: user.email,
            subject: "Resend: Verify Your DTube Account",
            html: `
                <h2>Verify your DTube account</h2>
                <p>Click below to verify:</p>
                <a href="${verificationUrl}">Verify Email</a>
                <p>This link expires in 24 hours.</p>
            `,
        });

        res.json({
            message: "Verification email resent successfully",
        });

    } catch (error) {

        res.status(500).json({
            message: error.message,
        });

    }
};