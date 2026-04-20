const userModel = require("../models/userModels");
const bcrypt= require("bcryptjs")
const jwt=require('jsonwebtoken')
async function userSingUpController(req , res) {
     
 
    try{
          
           const { name , email , password}=req.body;
        
            const user = await userModel.findOne({email})
            if(user)
            {
              throw new Error("Already user exits.")
            }
           if(!name)
           {
             throw new Error("Please provide name")
           }
      
           if(!email)
           {
             throw new Error("Please provide email")
           }
      
            if(!password)
           {
             throw new Error("Please provide password")
           }
      
            const hashPassword = await bcrypt.hash(password, 10);
     
            if(!hashPassword)
            {
                throw new Error("Something is wronge")
            }

            const payload={
                ...req.body,
                role:"GENERAL",
                password:hashPassword
            }

 
           const userData=new userModel(payload);
           const saveUser= await  userData.save()
          // ✅ Create JWT Token
          const tokenData={
            id: saveUser._id,
           email: saveUser.email
          }
             
             
                        const token= jwt.sign(tokenData, process.env.TOKEN_SECRET_KEY, { expiresIn: 60 * 60 * 8 });
             
             
                          const tokenOption={
                             httpOnly:true,
                              secure:process.env.NODE_ENV === "production"

                          }
                          res.cookie("token", token,tokenOption).json({
             
                             message:"SignUp Successfully",
                             data:token,
                             success:true,
                             error:false
                          })

          res.status(201).json({
            data:saveUser,
            success:true,
            error:false,
            message:"User Created Successfully"

           })
        console.log(" user sigup detail" ,saveUser );
    }
    catch(err){
          
        res.json({
            message:err.message || err,
            error:true,
            success:false
        })
    
    }
}


module.exports=userSingUpController
