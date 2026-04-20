import React, { useState } from 'react'
import { MdEdit } from "react-icons/md";
import { AdminEditProduct } from './AdminEditProduct';
import displayINRCurrency from '../helpers/displayCurrency';
export const AdminProductCard = ({data ,fetchData}) => {

    const[editProduct , setEditProduct]=useState(false)

  return (
   
      <div className='p-4 bg-white rounded cursor-pointer w-40 h-64 flex flex-col justify-between'>
  <div>
    <div className='w-32 h-32 flex justify-center items-center mx-auto'>
      <img src={data?.productImage[0]} className='object-contain h-full' />
    </div>
    <h1 className='text-ellipsis line-clamp-2 h-12 mt-2'>
      {data.productName}
    </h1>
  </div>

  <div className='flex justify-between items-center mt-2'>
    <p className='font-semibold'>{displayINRCurrency(data.sellingPrice)}</p>
    <div
      className='w-fit p-2 bg-green-100 hover:bg-green-600 rounded-full hover:text-white cursor-pointer'
      onClick={() => setEditProduct(true)}
    >
      <MdEdit />
    </div>
  </div>
</div>

   
  )
}
