import React, { useEffect, useState } from 'react'
import { UploadProduct } from '../components/UploadProduct'
import SummaryApi from '../comman';
import { AdminProductCard } from '../components/AdminProductCard';

export const AllProducts = () => {

  const [display ,setDisplay]=useState(false);
  const[allProduct ,setAllProduct]=useState([]);

  const fetchAllProduct=async()=>{

    const response=await fetch(SummaryApi.AllProduct.url)
    const dataResponse= await response.json()

    setAllProduct(dataResponse?.data || [])
  }

  useEffect(()=>{

    fetchAllProduct()
  },[])


  return (
    <div>

      <div className='bg-white py-4  px-3 flex justify-between items-center'>
         <h2 className='font-bold text-lg'>All products</h2>
         <button className='py-3 px-2 border-2 cursor-pointer hover:bg-amber-600 hover:text-white rounded-full' onClick={()=>setDisplay(true)}>Upload Product</button>
      </div>


         {/* all product */}

         <div className='flex items-center flex-wrap gap-5 py-4 h-[calc(100vh-190px)] overflow-y-scroll'>
          {
            allProduct.map((product ,index)=>{

              return(
                <AdminProductCard 
                data={product}
                 key={index+"allProduct"}
                  fetchData={fetchAllProduct}
                 />
              )
            })
          }
         </div>

      {/* {Upload product} */}
        {
          display&&(
            <UploadProduct onClose={()=>setDisplay(false) } onSuccess={fetchAllProduct}
            />
          )
        }
    </div>
  )
}
