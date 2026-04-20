// controllers/verifyOtp.js

const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const userModel = require("../models/userModels");

exports.verifyOtp = async (req, res) => {
  const { email, otp } = req.body;

  const user = await userModel.findOne({ email });

  if (!user) return res.status(404).json({ message: "User not found" });

 if (user.otpExpires < Date.now()) {
  user.otpAttempts = 0; // reset
  await user.save();

  return res.status(400).json({
    message: "OTP expired"
  });
}
  if (user.otpAttempts >= 5)
    return res.status(429).json({ message: "Too many attempts" });

   if (!user.otpHash) {
  return res.status(400).json({
    message: "No OTP requested"
  });
}

  const isMatch = await bcrypt.compare(otp, user.otpHash);

  if (!isMatch) {
    user.otpAttempts++;
    await user.save();
    return res.status(400).json({ message: "Wrong OTP" });
  }

  user.isVerified = true;
  user.otpHash = undefined;
  user.otpExpires = undefined;
  user.otpAttempts = 0;

  await user.save();

 const token = jwt.sign(
  { id: user._id },
  process.env.TOKEN_SECRET_KEY,
  { expiresIn: "7d" }
);

// ✅ cookie में भेजो
res.cookie("token", token, {
  httpOnly: true,
  secure: false,
  sameSite: "lax",
});

return res.json({ message: "Login success" });
};