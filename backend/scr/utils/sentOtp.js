const nodemailer = require("nodemailer");
const path = require("path");

const sendOTP = async (email, otp) => {
    const transporter = nodemailer.createTransport({
        service: "gmail",
        auth: {
            user: process.env.EMAIL_USER,
            pass: process.env.EMAIL_PASS
        }
    });

    const currentYear = new Date().getFullYear();
    const logoPath = path.join(__dirname, "../assets/logo-dark.png");

    const mailOptions = {
        from: `"Sun Optics Verification" <${process.env.EMAIL_USER}>`,
        to: email,
        subject: "Verify Your Email Address - Sun Optics",
        attachments: [
            {
                filename: 'logo.png',
                path: logoPath,
                cid: 'sunopticslogo'
            }
        ],
        html: `
        <!DOCTYPE html>
        <html>
        <head>
            <meta charset="utf-8">
            <style>
                body {
                    font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
                    background-color: #f4f6f8;
                    margin: 0;
                    padding: 0;
                }
                .container {
                    max-width: 600px;
                    margin: 40px auto;
                    background-color: #ffffff;
                    border-radius: 12px;
                    overflow: hidden;
                    box-shadow: 0 8px 24px rgba(0, 0, 0, 0.08);
                    border-top: 6px solid #f59e0b;
                }
                .header {
                    background-color: #0d0d0d;
                    padding: 30px;
                    text-align: center;
                    border-bottom: 2px solid #f59e0b;
                }
                .logo {
                    max-height: 60px;
                    width: auto;
                    display: inline-block;
                }
                .content {
                    padding: 40px 30px;
                    color: #1f2937;
                    line-height: 1.6;
                }
                .title {
                    font-size: 22px;
                    font-weight: bold;
                    color: #d97706;
                    margin-bottom: 20px;
                }
                .otp-box {
                    background-color: #fffbeb;
                    border: 2px dashed #f59e0b;
                    border-radius: 10px;
                    padding: 22px;
                    text-align: center;
                    margin: 30px 0;
                }
                .otp-code {
                    font-size: 36px;
                    font-weight: bold;
                    letter-spacing: 6px;
                    color: #b45309;
                }
                .footer {
                    background-color: #fafafa;
                    padding: 20px 30px;
                    text-align: center;
                    font-size: 13px;
                    color: #6b7280;
                    border-top: 1px solid #f3f4f6;
                }
            </style>
        </head>
        <body>
            <div class="container">
                <div class="header">
                    <img src="cid:sunopticslogo" alt="Sun Optics Logo" class="logo" />
                </div>
                <div class="content">
                    <div class="title">Verify Your Email Address</div>
                    <p>Hello,</p>
                    <p>Thank you for choosing <strong>Sun Optics</strong>. Please use the following One-Time Password (OTP) to complete your email verification process. This code is valid for <strong>5 minutes</strong>.</p>
                    <div class="otp-box">
                        <div class="otp-code">${otp}</div>
                    </div>
                    <p>If you did not request this verification, please ignore this email or contact support.</p>
                    <p>Best regards,<br><strong>The Sun Optics Team</strong></p>
                </div>
                <div class="footer">
                    &copy; ${currentYear} Sun Optics. All rights reserved.
                </div>
            </div>
        </body>
        </html>
        `
    };

    await transporter.sendMail(mailOptions);
};

module.exports = sendOTP;