const userModel = require("../models/userModels");


async function updateUser(req, res){


    try{
         
        const sessionUser=req.userId;

        const {userId , email, name, role}=req.body

        const payload={
            ...(email && {email:email}),
             ...(name && {name:name}),
              ...(role && {role:role}),
        }
      
         
        const user=await userModel.findById(sessionUser);

        console.log(" user role" ,user.role);




        const userUpadate= await userModel.findByIdAndUpdate(userId , payload);

        res.json({
            data:userUpadate,
            message:"User Upadated",
            error:false,
            success:true,
        })
    }
    catch(err)
    {
        res.status(400).json({
            message:err.message || err,
            error:true,
            success:false
         })
    }

}


module.exports=updateUser