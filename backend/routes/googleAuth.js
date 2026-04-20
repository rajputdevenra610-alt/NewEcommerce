


const express=require("express")
 const passport=require("passport")
 const jwt=require("jsonwebtoken");
 

 const routergoogle=express.Router()

 routergoogle.get(
   "/google",
  passport.authenticate("google", {
    scope: ["profile", "email"],
    session: false
  })
 )

routergoogle.get(
  "/google/callback",
  passport.authenticate("google", {
    session: false,
    failureRedirect: `${process.env.FRONTEND_URL}/login`
  }),
  (req, res) => {
    const token = jwt.sign(
      { id: req.user._id },
      process.env.TOKEN_SECRET_KEY,
      { expiresIn: "7d" }
    );

    res.cookie("token", token, {
      httpOnly: true,
      secure: false,
      sameSite: "lax"
    });

    res.redirect(process.env.FRONTEND_URL);
  }
);


module.exports =routergoogle