const productModel = require("../models/productModel");

async function getCategoryForFilterController(req ,res){

    try{

        const productCategory=await productModel.distinct("category");

        return res.status(200).json({
            success:true,
            message:"data get successfully",
            data:productCategory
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

module.exports=getCategoryForFilterController