const userModel = require("../models/userModels")


async function AllUser(req,res){

    try{
           

          const allusers= await userModel.find();
          
                res.status(200).json({
                message:"User Data successfully",
                data:allusers,
                error:false,
                success:true,
                });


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

module.exports=AllUser