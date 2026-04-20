import addToCardModel from "../models/CardsProduct.js";
import Order from "../models/orderModel.js";
import razorpay from 'razorpay'
import dotenv from 'dotenv'
import userModel from "../models/userModels.js";
dotenv.config()


const currency='inr';

 const  razorpayInstance = new razorpay({
  key_id: process.env.RAZOPAY_API_KEY,
  key_secret: process.env.RAZOPAY_SECREAT_KEY,
});


//for user
async function placeOrderController(req,res) {


    try{

        const {items, amount,address}=req.body;
        const userId=req.userId;
        const orderData={
            items,
            amount,
            userId,
            address,
            paymentMethod:'COD',
            payment:false,
            date:Date.now()
        }
       const newOrder=new Order(orderData)
       await newOrder.save()
       
       await addToCardModel.deleteMany({ userId: userId });
     res.status(201).json({
      success: true,
      message: "Order placed and cart cleared"
    });
    }
    catch(err)
    {
 res.status(500).json({
      success: false,
      message: "Something went wrong"
    });
    }
    
}

export default placeOrderController


export const userOrder=async(req , res )=>{

    try
    {
       const userId=req.userId;
       const orders= await Order.find({userId})
       return res.status(200).json(orders)
    }
    catch(err)
    {
       return res.status(500).json({
          success:false,
          message:err.message
       })
    }
}



// for admin



export const allOrder=async(req , res)=>{
    try
    {
      const orders=await Order.find({});
      return res.status(200).json(orders);
    }
    catch(err)
    {
     return res.status(500).json({
          success:false,
          message:err.message || "adminallordeer error"
       })

       
    }
}


export const updateStatus=async(req, res)=>{

    try
    {
      const {orderId ,status}=req.body;

      console.log(" orderId and status " ,orderId ,status);
     await Order.findByIdAndUpdate(
  orderId,
  { status },
  { new: true }   
);
      return res.status(200).json({message:"status updated"});
    }
    catch(err)
    {
      return res.status(500).json({
          success:false,
          message:err.message
       })
    }
}




export const placeOrderRazorpay =async(req, res)=>{

  try{

    const {items , amount ,address}=req.body;
    const userId=req.userId;

    const orderData={
      items,
      amount,
      userId,
      address,
      paymentMethod:'Razorpay',
      payment:false,
      date:Date.now()
    }

    const newOrder =new Order(orderData);
     await newOrder.save()

     const options ={
      amount:amount*100,
      currency:currency.toUpperCase(),
      receipt:newOrder._id.toString()
     }

     await razorpayInstance.orders.create(options,(error,order)=>{

      if(error){
        console.log("razorpay error",error)
        return res.status(500).json(error)
      }

      res.status(200).json(order)
     })
  }
  catch(err)
  {
    console.log("razorpay error ", err)
    res.status(500).json({message:err.message})
  }
}



export const verifyRazorpay=async(req ,res)=>{

  try
  {
    const userId=req.userId
    const{razorpay_order_id}=req.body
    const orderInfor= await razorpayInstance.orders.fetch(razorpay_order_id)

     if(orderInfor.status==='paid'){
       await Order.findByIdAndUpdate(orderInfor.receipt,
        {payment:true});
         await addToCardModel.deleteMany({ userId: userId });
        res.status(200).json({message:"payment succesfull"})
     }
     else
     {
      res.json({message:"payment faild"})
     }

  }
  catch(err)
  {
    console.log(" verify razorpay fail", err)
  }
}