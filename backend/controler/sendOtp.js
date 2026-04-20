
const userModel = require("../models/userModels");
const sendEmail = require("../utilty/sendEmail");
const bcrypt=require('bcryptjs')
// simple in-memory rate limit (per IP)
const rateLimitMap = new Map();

exports.sendOtp = async (req, res) => {
  try {
    const { email } = req.body;
    const ip = req.ip;

    // ✅ 1. RATE LIMIT (max 5 requests / 5 min per IP)
    const currentTime = Date.now();
    const windowTime = 5 * 60 * 1000; // 5 min

    if (!rateLimitMap.has(ip)) {
      rateLimitMap.set(ip, []);
    }

    const requests = rateLimitMap.get(ip).filter(time => currentTime - time < windowTime);
    requests.push(currentTime);
    rateLimitMap.set(ip, requests);

    if (requests.length > 5) {
      return res.status(429).json({ message: "Too many requests, try later" });
    }

    // ✅ 2. FIND OR CREATE USER
    let user = await userModel.findOne({ email });
    if (!user) user = new userModel({ email });

    // ✅ 3. COOLDOWN (60 sec)
    if (user.otpLastSentAt && Date.now() - user.otpLastSentAt < 60000) {
      return res.status(429).json({ message: "Wait 60 sec before retry" });
    }

    // ✅ 4. GENERATE OTP
    const otp = Math.floor(100000 + Math.random() * 900000).toString();

    // ✅ 5. HASH OTP
    user.otpHash = await bcrypt.hash(otp, 5);
    user.otpExpires = Date.now() + 5 * 60 * 1000;
    user.otpAttempts = 0;
    user.otpLastSentAt = Date.now();

    await user.save();

    // ✅ 6. SEND EMAIL (with error handling)
    try {
       sendEmail(email, `Your OTP is ${otp}`);
    } catch (emailError) {
      console.error("Email send failed:", emailError);

      return res.status(500).json({
        message: "OTP generated but email failed. Try again later",
      });
    }

    // ✅ 7. SUCCESS RESPONSE
   return  res.json({ message: "OTP Sent Successfully" });

  } catch (error) {
    console.error("Server error:", error);

   return  res.status(500).json({
      message: "Something went wrong",
    });
  }
};