

// const jwt=require('jsonwebtoken')

// async function authToken(req , res, next){
  
//     try{
//      const token = req.cookies?.token || req.headers['authorization']?.replace("Bearer ", "");
    
//      console.log("step 1 ,,,,", token)
//     if(!token)
//     {

//       return res.status(200).json({
//           message:"User Not Login.../////",
//           error:true,
//           success:false
//       })
//     }
    


//        jwt.verify(token, process.env.TOKEN_SECRET_KEY, function(err, decoded) {
//   console.log(err) 
//    console.log(" deecode " , decoded)

//       if(err){
//         console.log("error auth" ,err)
//       }
     
//       req.user=user
//       req.userId=decoded?._id

//       next()

// });
              
//             console.log(" token are available------- ", token);
//     }
//     catch(err)
//     {
      
//       res.status(400).json({
//           message:err.message || err,
//           data:[],
//           error:true,
//           success:false
//         })
        
//     }
// }
// module.exports = authToken


const jwt = require("jsonwebtoken");
const userModel = require("../models/userModels");

async function authToken(req, res, next) {
  try {

      console.log("00000000000000,,,,",req.body)
    const token =
      req.cookies?.token ||
      req.headers["authorization"]?.replace("Bearer ", "");

    if (!token) {
      return res.status(401).json({
        message: "User Not Login",
        error: true,
        success: false,
      });
    }

    // ✅ verify token
    const decoded = jwt.verify(token, process.env.TOKEN_SECRET_KEY);

    // ✅ get user from DB
    const user = await userModel.findById(decoded.id);

    if (!user) {
      return res.status(401).json({
        message: "User not found",
        error: true,
        success: false,
      });
    }

    // ✅ attach user
    req.user = user;
    req.userId = user._id;

    next();
  } catch (err) {
    return res.status(401).json({
      message: err.message || err,
      error: true,
      success: false,
    });
  }
}

module.exports = authToken;