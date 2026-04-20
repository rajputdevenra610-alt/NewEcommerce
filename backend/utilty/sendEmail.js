// utils/sendEmail.js
const nodemailer = require("nodemailer");

const sendEmail = async (email, text) => {
  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: process.env.EMAIL,
      pass: process.env.EMAIL_PASS,
    },
  });

  await transporter.sendMail({
    from: process.env.EMAIL,
    to: email,
    subject: "OTP Code",
    text,
  });
};

module.exports = sendEmail;