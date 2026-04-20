import React, { useEffect, useState } from 'react'
import SummaryApi from '../comman';
import { data } from 'react-router-dom';

export const AllOrder = () => {

  const [orders, setOrders] = useState([]);

  const fetchdata = async () => {
    try {
      const response = await fetch(SummaryApi.Allorders.url, {
        method: "GET",
        credentials: "include"
      });

      const dataresponse = await response.json();
      setOrders(dataresponse);
    } catch (err) {
      console.log("all orders error");
    }
  };
 console.log("all orders error",orders);


   const handleStatusChange=async(orderId ,newStatus)=>
   {
       console.log("CALLED:", orderId, newStatus);
                setOrders((prev) =>
            prev.map((order) =>
                order._id === orderId ? { ...order, status: newStatus } : order
            )
            );

      try{
      const responce=await fetch(SummaryApi.UpdateStatus.url,{
      method: "post",
      headers: {
        "Content-Type": "application/json",
      },
      credentials: "include",
      body: JSON.stringify({
        orderId,
        status: newStatus,
      }),
    });
   
      const data = await responce.json();
console.log("BACKEND RESPONSE:", data);

  } catch (error) {
    console.log("status update error",error);
  }

   }


   
   const getStatusColor = (status) => {
  switch (status) {
    case "Delivered":
      return "bg-green-200";
    case "Cancelled":
      return "bg-red-200";
    case "Pending":
      return "bg-yellow-200";
    default:
      return "bg-gray-200";
  }
};
  useEffect(() => {
    fetchdata();
  }, []);

   console.log("status update....",orders);
  return (
     <div className="p-4 sm:p-6">

      <h2 className="text-xl sm:text-2xl font-semibold mb-4">
        All Orders
      </h2>

      {/* Cards Grid */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">

        {orders.map((order) => (
          <div
            key={order._id}
            className="bg-white shadow-md rounded-xl p-4 border hover:shadow-lg transition"
          >
            {/* User */}
            <h3 className="text-lg font-semibold">
              {order.address?.firstName} {order.address?.lastName}
            </h3>

            <p className="text-sm text-gray-500 break-all">
              {order.address?.email}
            </p>

            {/* Amount */}
            <p className="mt-2 font-medium">
              Amount: <span className="text-green-600">₹{order.amount}</span>
            </p>

            {/* Payment */}
            <p className="text-sm">
              Method: {order.paymentMethod}
            </p>

           <p className="text-sm mt-1">
  Status:{" "}
  <select
    value={order.status || "Order Placed"}
    onChange={(e) => handleStatusChange(order._id, e.target.value)}
    className={`px-2 py-1 rounded text-xs border ${getStatusColor(order.status)}`}
  >
    <option>Order Placed</option>
    <option>Pending</option>
    <option>Shipped</option>
    <option>Delivered</option>
    <option>Cancelled</option>
  </select>
</p>
            {/* Date */}
           <p className='flex   '>Date:<p className='ml-2 text-sm mt-[3px]'>{new Date(order.createdAt).toLocaleDateString()}</p></p>
             {/* total items */}
             <p>Total quantity:{order.items.length}</p>
            {/* Items */}
            <div className="mt-3 border-t pt-2">
              <p className="text-sm font-medium">Items:</p>

              {order.items.map((item) => (
                <div key={item._id} className="text-sm text-gray-600">
                  • {item.productId?.productName}
                </div>
              ))}
            </div>

           
          </div>
        ))}

      </div>
    </div>
  );
}