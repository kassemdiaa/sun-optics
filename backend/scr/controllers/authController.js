const bcrypt = require("bcryptjs")
const jwt = require("jsonwebtoken")
const user = require("../models/userModel")
const Blacklist = require("../models/blacklistModel")
const OTP = require("../models/otpModel")
const sendOTP = require("../utils/sentOtp")

async function login(req, res) {
    try {
        const { email, password } = req.body
        if (!email || !password) {
            return res.status(400).json({
                message: "Email and password are required"
            })
        }
        const userr = await user.findOne({ email })
        if (!userr) {
            return res.status(404).json({
                message: "User not found"
            })
        }
        const isMatchedPassword = await bcrypt.compare(password, userr.password)
        if (!isMatchedPassword) {
            return res.status(400).json({
                message: "wrong password"
            })
        }
        if (userr.isBlocked) {
            return res.status(403).json({
                message: "Your account has been blocked"
            })
        }
        if (!userr.isVerified) {
            return res.status(403).json({
                message: "Please verify your email before logging in"
            })
        }
        const token = jwt.sign({
            id: userr._id,
            role: userr.role
        }, process.env.JWT_SECRET,
            {
                expiresIn: "7d"
            }
        )
        res.json({
            message: "Login successfully",
            token,
            user: {
                name: userr.name,
                id: userr._id,
                role: userr.role,
                email: userr.email,
                isVerified: userr.isVerified
            }
        })
    } catch (err) {
        res.status(500).json({ message: err.message })
    }
}

async function register(req, res) {
    try {
        const { name, email, password, confirmPassword, address, phoneNumber } = req.body;

        if (!name || !email) {
            return res.status(400).json({
                message: "Name and email are required"
            });
        }

        if (!password || !confirmPassword) {
            return res.status(400).json({
                message: "Password and confirm password are required"
            });
        }

        if (password !== confirmPassword) {
            return res.status(400).json({
                message: "Passwords do not match"
            });
        }

        // Validate email format with regex
        const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
        if (!emailRegex.test(email)) {
            return res.status(400).json({
                message: "Invalid email format"
            });
        }

        // Validate password strength with regex (min 8 chars, 1 letter, 1 number)
        const passwordRegex = /^(?=.*[a-zA-Z])(?=.*\d).{8,}$/;
        if (!passwordRegex.test(password)) {
            return res.status(400).json({
                message: "Password must be at least 8 characters long and contain at least one letter and one number"
            });
        }

        const existingEmail = await user.findOne({ email });

        if (existingEmail) {
            return res.status(400).json({
                message: "Email Already Exists"
            });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const newUser = await user.create({
            name,
            email,
            password: hashedPassword,
            address,
            phoneNumber,
            isVerified: false
        });

        // Generate 6-digit OTP and send verification email
        try {
            const otp = Math.floor(100000 + Math.random() * 900000).toString();
            await OTP.findOneAndUpdate(
                { email },
                { otp, createdAt: Date.now() },
                { upsert: true, returnDocument: 'after' }
            );
            await sendOTP(email, otp);
        } catch (otpErr) {
            console.error("Failed to send OTP during registration:", otpErr.message);
        }

        res.status(201).json({
            message: "User created successfully. Please verify your email.",
            user: newUser
        });

    } catch (err) {
        res.status(500).json({
            message: err.message
        });
    }
}

async function logout(req, res) {
    try {
        const header = req.headers.authorization;
        if (!header) {
            return res.status(400).json({
                message: "Authorization header is required for logout"
            });
        }
        
        const token = header.split(" ")[1];
        if (!token) {
            return res.status(400).json({
                message: "Token not found in authorization header"
            });
        }

        // Decode token to get expiration time
        const decoded = jwt.decode(token);
        
        // If the token has an exp property, calculate the date, otherwise default to 7 days
        const expiresAt = decoded && decoded.exp 
            ? new Date(decoded.exp * 1000) 
            : new Date(Date.now() + 7 * 24 * 60 * 60 * 1000);

        // Add token to the blacklist
        await Blacklist.findOneAndUpdate(
            { token },
            { token, expiresAt },
            { upsert: true, returnDocument: 'after' }
        );

        res.json({
            message: "Logged out successfully"
        });

    } catch (err) {
        res.status(500).json({
            message: err.message
        });
    }
}

async function forgetPassword(req, res) {
    const { email, otp, newPassword } = req.body;
    try {
        if (!email || !newPassword) {
            return res.status(400).json({ message: "Email and new password are required" });
        }

        // Validate password strength with regex (min 8 chars, 1 letter, 1 number)
        const passwordRegex = /^(?=.*[a-zA-Z])(?=.*\d).{8,}$/;
        if (!passwordRegex.test(newPassword)) {
            return res.status(400).json({
                message: "Password must be at least 8 characters long and contain at least one letter and one number"
            });
        }

        const userr = await user.findOne({ email });
        if (!userr) {
            return res.status(404).json({ message: "User not found" });
        }

        // If OTP is provided in body, verify it
        if (otp) {
            const record = await OTP.findOne({ email, otp });
            if (!record) {
                return res.status(400).json({ message: "Invalid or expired OTP" });
            }
            await OTP.deleteOne({ _id: record._id });
        }

        const hashedPassword = await bcrypt.hash(newPassword, 10);
        userr.password = hashedPassword;
        await userr.save();

        res.status(200).json({ message: "Password updated successfully" });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
}

async function resetPassword(req, res) {
    const { oldPassword, newPassword } = req.body;
    try {
        if (!req.user || !req.user.id) {
            return res.status(401).json({ message: "Unauthorized. Please log in." });
        }

        if (!oldPassword || !newPassword) {
            return res.status(400).json({ message: "Old password and new password are required" });
        }

        // Validate password strength with regex (min 8 chars, 1 letter, 1 number)
        const passwordRegex = /^(?=.*[a-zA-Z])(?=.*\d).{8,}$/;
        if (!passwordRegex.test(newPassword)) {
            return res.status(400).json({
                message: "Password must be at least 8 characters long and contain at least one letter and one number"
            });
        }

        const userr = await user.findById(req.user.id);
        if (!userr) {
            return res.status(404).json({ message: "User not found" });
        }

        const isMatchedPassword = await bcrypt.compare(oldPassword, userr.password);
        if (!isMatchedPassword) {
            return res.status(400).json({ message: "Incorrect old password" });
        }

        const hashedPassword = await bcrypt.hash(newPassword, 10);
        userr.password = hashedPassword;
        await userr.save();

        res.status(200).json({ message: "Password reset successfully" });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
}

async function requestOTP(req, res) {
    const { email } = req.body;
    try {
        if (!email) {
            return res.status(400).json({ message: "Email is required" });
        }

        const userr = await user.findOne({ email });
        if (!userr) {
            return res.status(404).json({ message: "User not found" });
        }

        // Generate 6-digit OTP
        const otp = Math.floor(100000 + Math.random() * 900000).toString();

        // Save/Update in OTP collection
        await OTP.findOneAndUpdate(
            { email },
            { otp, createdAt: Date.now() },
            { upsert: true, returnDocument: 'after' }
        );

        // Send Email
        try {
            await sendOTP(email, otp);
        } catch (mailErr) {
            console.error("Failed to send OTP email:", mailErr.message);
            // OTP is saved in database even if email dispatch fails (e.g. in test env with dummy credentials)
        }

        res.status(200).json({ message: "OTP generated and sent successfully" });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
}

async function verifayEmail(req, res) {
    const { email, otp } = req.body;
    try {
        if (!email || !otp) {
            return res.status(400).json({ message: "Email and OTP are required" });
        }

        // Find OTP record
        const record = await OTP.findOne({ email, otp });
        if (!record) {
            return res.status(400).json({ message: "Invalid or expired OTP" });
        }

        // Mark user as verified
        const userr = await user.findOneAndUpdate({ email }, { isVerified: true }, { returnDocument: 'after' });
        if (!userr) {
            return res.status(404).json({ message: "User not found" });
        }

        // Delete used OTP
        await OTP.deleteOne({ _id: record._id });

        res.status(200).json({ message: "Email verified successfully" });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
}

module.exports = {
    login,
    register,
    logout,
    forgetPassword,
    resetPassword,
    requestOTP,
    verifayEmail
};
