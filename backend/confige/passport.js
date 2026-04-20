
import  passport  from "passport";
import { Strategy as GoogleStrategy } from "passport-google-oauth20";
import userModel from "../models/userModels.js";


passport.use(new GoogleStrategy({
    clientID:process.env.GOOGLE_CLIENT_ID,
    clientSecret:process.env.GOOGLE_CLIENT_SECRET,
    callbackURL: "/auth/google/callback"
  },
  async(accessToken, refreshToken, profile, done)=>{
    
    console.log("user google login data ,,",profile)

    try{
         let user = await userModel.findOne({
          $or: [
            { googleId: profile.id },
            { email: profile.emails[0].value }
          ]
        });
         if(!user)
         {
           user=await userModel.create({
             googleId:profile.id,
             name:profile.displayName,
            email:profile.emails[0].value,
           profilepic:profile.photos?.[0]?.value||
    "https://via.placeholder.com/150",
           role:"GENERAL"
           })
         }
         else
         {
            if (!user.googleId) {
            user.googleId = profile.id;
            await user.save();
            }
         }

         return done(null,user)
    }
    catch(err)
    {
        return done(err, null)

    }

  }
));

