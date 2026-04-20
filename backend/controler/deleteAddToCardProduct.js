const addToCardModel = require("../models/CardsProduct")


const deleteAddToCardProduct=async(req, res)=>{

    try{

        const currentUserId=req?.userId
        const addToCartProductId=req?.body?._id

        const deleteProduct= await addToCardModel.deleteOne({_id : addToCartProductId})

        res.json({
            message:"Product delete from Cart",
            error:false,
            success:true,
            data:deleteProduct
        })
    }
    catch(err)
    {
          res.json({
            message : err?.message || err,
            error : true,
            success : false
        })
    }
}

module.exports=deleteAddToCardProduct