import React, { useContext, useEffect, useState } from "react";
import SummaryApi from "../comman";
import { MdCurrencyRupee } from "react-icons/md";
import { Link, useNavigate } from "react-router-dom";
import Context from "../context";

const placeOrder = () => {
  
  const [data ,setData]=useState([]);
  const[total,setTotal]=useState(0);
  const[quantity,setQuantity]=useState(0);
  const[show,setShow]=useState("")
  const navigate=useNavigate()
  const  {fetchUserAddToCart}=useContext(Context)
  const[formdata,setFormData]=useState({
    firstName:'',
    lastName:'',
    email:'',
    street:'',
    city:'',
    state:'',
    pincode:'',
    country:'',
    phone:''
  })

  const onchangehandler=(e)=>{
   const name=e.target.name
   const value=e.target.value

   setFormData(data=>({...data,[name]:value}))
  }
  const fetchdata=async()=>{

    const responce= await fetch(SummaryApi.addToCartProductView.url,
      {
         method:"get",
      credentials:"include"
      }
    )

    const dataresponce= await responce.json()

    setData(dataresponce.data)

    
  }
console.log("dataaaaaaaaa",data)
 


const initPay = (order) => {
  const options = {
    key: import.meta.env.VITE_RAZOPAY_API_KEY,
    amount: order.amount,
    currency: order.currency,
    name: "Order Payment",
    description: "Order Payment",
    order_id: order.id, // ⚠️ also fix this (_id → id)

    handler: async (response) => {
      console.log("PAYMENT SUCCESS:", response);

       const data= await fetch(SummaryApi.verifyRazorpay.url,{
        method:"post",
         headers:{
          "Content-Type":"application/json"
        },
        credentials:"include",
        body: JSON.stringify(response)
       })
        const dataresponce=await data.json();
        console.log("verify razorpay", dataresponce)

         fetchUserAddToCart()
      navigate("/orderpage")
    },

     method: {
    upi: true,
    card: true,
    netbanking: true,
    wallet: true,
  }
  };

  // ✅ YAHI MAIN LINE MISSING THI
  const rzp = new window.Razorpay(options);
  rzp.open();
};



const onsubmithandler=async(e)=>{
e.preventDefault()


  
let orderData={
  address:formdata,
  items:data,
  amount:total,
  paymentMethod:show
}

  if(show==='cod')
  {
          const result= await fetch(SummaryApi.PlaceOrderMethod.url,{
        method:"post",
        headers:{
          "Content-Type":"application/json"
        },
        credentials:"include",
        body: JSON.stringify(orderData)

      })
        const dataresponce= await result.json()
      console.log("result aapaake paas he", dataresponce)

      fetchUserAddToCart()

      navigate("/orderpage")
      
  }
  else if(show==='razorpay')
  {
     try
     {
         const resultRazorpay=await fetch(SummaryApi.Razorpay.url,{
          method:"post",
            headers:{
          "Content-Type":"application/json"
        },
        credentials:"include",
        body: JSON.stringify(orderData)
         })

         const dataResponce=await resultRazorpay.json();
         console.log("razorpay error", dataResponce)
         if(dataResponce)
         {
           initPay(dataResponce)
         }
     }
     catch(err)
     {
        console.log("razorpay error", err)
     }
  }

}






useEffect(()=>{
fetchdata()

},[])


useEffect(()=>{
  let total=0;
  let quantity=0;
  data.map((item)=>{
    total+=item.productId.sellingPrice *item.quantity;
    quantity+=item.quantity;
  })

  setTotal(total)
  setQuantity(quantity)
},[data])
  


  return (
      <div className="min-h-screen bg-gradient-to-r from-teal-900 to-black p-10 text-white">

      <form onSubmit={onsubmithandler} className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10">

        {/* LEFT SIDE FORM */}
        <div>

          <h1 className="text-3xl mb-6 font-semibold">
            DELIVERY INFORMATION
          </h1>

          <div className="grid grid-cols-2 gap-4">

            <input
              type="text"
              placeholder="First name"
              value={formdata.firstName}
              onChange={onchangehandler}
              name="firstName"
              className="col-span-1 p-3 bg-slate-700 rounded"
              required
            />

            <input
              type="text"
              placeholder="Last name"
               value={formdata.lastName}
              onChange={onchangehandler}
              name="lastName"
              className="col-span-1 p-3 bg-slate-700 rounded"
              required
            />

            <input
              type="email"
              placeholder="Email address"
               value={formdata.email}
              onChange={onchangehandler}
              name="email"
              className="col-span-2 p-3 bg-slate-700 rounded"
               required
            />

            <input
              type="text"
              placeholder="Street"
               value={formdata.street}
              onChange={onchangehandler}
              name="street"
              className="col-span-2 p-3 bg-slate-700 rounded"
               required
            />

            <input
              type="text"
              placeholder="City"
               value={formdata.city}
              onChange={onchangehandler}
              name="city"
              className="p-3 bg-slate-700 rounded"
               required
            />

            <input
              type="text"
              placeholder="State"
               value={formdata.state}
              onChange={onchangehandler}
              name="state"
              className="p-3 bg-slate-700 rounded"
               required
            />

            <input
              type="text"
              placeholder="Pincode"
               value={formdata.pincode}
              onChange={onchangehandler}
              name="pincode"
              className="p-3 bg-slate-700 rounded"
               required
            />

            <input
              type="text"
              placeholder="Country"
               value={formdata.country}
              onChange={onchangehandler}
              name="country"
              className="p-3 bg-slate-700 rounded"
               required
            />

            <input
              type="text"
              placeholder="Phone"
               value={formdata.phone}
              onChange={onchangehandler}
              name="phone"
              className="col-span-2 p-3 bg-slate-700 rounded"
               required
            />
    
          </div>

        </div>


        {/* RIGHT SIDE CART TOTAL */}

        <div>

          <h1 className="text-3xl mb-6 font-semibold">
            CART TOTALS
          </h1>

          <div className="border border-teal-400 p-6 rounded">

            <div className="flex justify-between py-3 border-b border-gray-600">
              <span>Quantity</span>
              <span>{quantity}</span>
            </div>

            <div className="flex justify-between py-3 border-b border-gray-600">
              <span>Shipping Fee</span>
              <span>₹40</span>
            </div>

            <div className="flex justify-between py-3 font-semibold text-lg">
              <span>Total</span>
                <span className="flex"><MdCurrencyRupee className="mt-1"/>{total}</span>
            </div>

          </div>


          {/* PAYMENT METHOD */}

          <h1 className="text-3xl mt-10 mb-4 font-semibold">
            PAYMENT METHOD
          </h1>

          <div className="space-y-3">

            <button type="button" onClick={() => setShow("razorpay")} className={`w-full  p-3 rounded text-black font-semibold ${show=="razorpay" ? "bg-blue-500" : "bg-teal-500"}`}>
              Razorpay
            </button>

            

            <button type="button" onClick={() => setShow("cod")} className={`w-full p-3 rounded text-black font-semibold ${show=="cod" ? "bg-blue-500" : "bg-green-500 "}`}>
              Cash On Delivery
            </button>

          </div>

        </div>
           {
            quantity !=0 ?(
               <button
          type="submit"
         className="md:col-start-2 w-full mb-4 bg-orange-500 p-3 rounded font-semibold"
 >
          Place Order
          </button>
            ):
            (
               <Link to="/"  className="md:col-start-2 w-full mb-4 text-center  bg-orange-500 p-3 rounded font-semibold"
>show Now
                
               </Link>
            )
           }
      </form>
    
    </div>
  );
};

export default placeOrder;