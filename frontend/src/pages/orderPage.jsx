import React, { useEffect, useState } from "react";
import SummaryApi from "../comman";

export const OrderPage = () => {

  const [data, setData] = useState([])

  const fetchData = async () => {
    try {

      const result = await fetch(SummaryApi.UserOrders.url, {
        method: "get",
        credentials: "include"
      })

      const responce = await result.json()
      setData(responce)

    } catch (err) {
      console.log("UserOrders data problem,,", err)
    }
  }

  console.log("data is coming wronge side ")
  console.log(" UserOrders dataaa", data)

  useEffect(() => {
    fetchData()
  }, [])

  return (
    <div className="bg-gradient-to-r from-amber-900 to-black w-full min-h-screen p-10">

      <h1 className="text-white text-4xl font-bold mb-10 text-center tracking-wide">
        My Orders
      </h1>

     <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">

{data.map((order) => (
  order.items.map((item) => (

    <div
      key={item._id}
      className="bg-white rounded-2xl shadow-xl p-6 hover:scale-105 transition duration-300"
    >

      {/* Status */}
      <div className="flex justify-between items-center mb-4">

        <span
          className={`px-3 py-1 text-xs rounded-full font-semibold
          ${
            order.status === "Order Placed"
              ? "bg-yellow-200 text-yellow-800"
              : order.status === "Shipped"
              ? "bg-blue-200 text-blue-800"
              : "bg-green-200 text-green-800"
          }`}
        >
          {order.status}
        </span>

        <span className="text-xs text-gray-500">
          {new Date(order.createdAt).toLocaleString()}
        </span>

      </div>

      {/* Product */}
      <div className="flex items-center gap-4">
        
        <img
          src={item.productId.productImage[0]}
          className="w-24 h-24 object-cover rounded-lg border"
        />

        <div className="flex flex-col">

          <p className="font-semibold text-gray-800">
            {item.productId.productName}
          </p>

          <p className="text-gray-500 text-sm">
            Price: ₹{item.productId.sellingPrice}
          </p>

          <p className="text-gray-500 text-sm">
            Quantity: {item.quantity}
          </p>
         
        </div>

      </div>
     <div className="mt-5 flex justify-between">
      <button className="cursor-pointer bg-amber-200 rounded-full p-2 hover:bg-amber-100">Track Order</button>
      <button className="cursor-pointer bg-amber-200 rounded-full p-2 hover:bg-amber-100">Cancel Order</button>
     </div>
    </div>

  ))
))}

</div>
        

      
    </div>
  )
}