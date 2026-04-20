const userModel = require("../models/userModels");
const bcrypt=require("bcryptjs")
const jwt=require('jsonwebtoken')
async function userSingInController(req, res)
 {
     try{
             
        const {email , password}=req.body;

          if(!email)
           {
             throw new Error("Please provide email")
           }
      
            if(!password)
           {
             throw new Error("Please provide password")
           }
      
           const user=await userModel.findOne({email})
            
           if(!user)
           {
            throw new Error(" User Not Found")
           }
           
           const checkPassword = await bcrypt.compare(password ,user.password);

           
           if(checkPassword)
           {

           const tokenData = {
                id: user._id,   // ✅ CHANGE THIS
                email: user.email,
              }

           const token= jwt.sign(tokenData, process.env. TOKEN_SECRET_KEY, { expiresIn: 60 * 60 * 8 });


             const tokenOption={
                httpOnly:true,
                secure:process.env.NODE_ENV === "production"

             }
             res.cookie("token", token,tokenOption).json({

                message:"Login Successfully",
                data:token,
                success:true,
                error:false
             })
           }
           else{
            throw new Error("Please check Password");
           }
           
      console.log(" user login detail" ,user );
     }
     catch(err)
     {

         res.json({
            message:err.message || err,
            error:true,
            success:false
        })

     }


 } 

 
module.exports=userSingInController