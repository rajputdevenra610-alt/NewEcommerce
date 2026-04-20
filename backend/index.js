const express = require("express");
const cors = require("cors");
require('dotenv').config();
const connectDB = require("./confige/db");

const cookieParser = require('cookie-parser');
const router = require("./routes");
const routergoogle=require("./routes/googleAuth")
const passport = require("passport");
require("./confige/passport");


const app = express();

// ✅ middleware pehle lagao
app.use(express.json({ limit: '10mb' })); 
app.use(express.urlencoded({ extended: true, limit: '10mb' }));
app.use(cookieParser());  // cookies ko parse kare
app.use(cors({
  origin: process.env.FRONTEND_URL,
  credentials: true
}));





//setup session 


app.use(passport.initialize());











// ✅ ab router lagao
app.use("/api", router);
app.use("/auth",routergoogle)
const PORT = process.env.PORT || 3000;

connectDB()
  .then(() => {
    app.listen(PORT, () => {
      console.log("✅ Connected to DB");
      console.log(`✅ Server running on port ${PORT}`);
    });
  })
  .catch(err => {
    console.error("❌ DB connection failed:", err.message);
    process.exit(1);
  });

