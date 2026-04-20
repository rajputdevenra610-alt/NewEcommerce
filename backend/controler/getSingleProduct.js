const productModel = require("../models/productModel")

const getSingleProductController=async(req,res)=>{

    try
    {
        const category=req.query.category
          
        const product=await productModel.find({category})

        return res.status(200).json({
            success:true,
            message :"get data successfully",
            data:product
        })
    }
    catch(err)
    {
        return res.status(500).json({
            success:false,
            message:err.message
        })
    }
}

module.exports=getSingleProductController