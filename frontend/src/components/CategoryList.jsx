import React, { useEffect } from 'react'
import { useState } from 'react'
import SummaryApi from '../comman';
import { Link } from 'react-router-dom';

export const CategoryList = () => {

  const [categoryProduct ,setCategoryProduct]=useState([]);
  const [loading ,setLoading]=useState(false);

 const categoryLoading = new Array(13).fill(null)

  const fetchCategoryproduct=async()=>{
    setLoading(true)
    const response =await fetch(SummaryApi.categoryProduct.url)
     const dataResponse= await response.json()
     setLoading(false)
     setCategoryProduct(dataResponse?.data);


    console.log("bhai data aa raha ya nahi", dataResponse)
  }


  
useEffect(() => {
  fetchCategoryproduct();
}, []);

  return (
    <div className='container mx-auto p-4  '>
      
        <div className='flex   items-cente gap-4   justify-between overflow-scroll scroll-container'>
          {
         
         loading ?(
          categoryLoading.map((el , index)=>{
             return (
              <div className='h-16 w-16 md:w-20 md:h-20 rounded-full  overflow-hidden bg-slate-200 animate-pulse' key={"categoryLoading"+index}> 

              </div>
             )
          })
            
         ):(
           categoryProduct.map((product ,index)=>{
            return(
              <Link to={"/product-category?category="+product?.category} key={product?.category}>
                <div  className=' cursor-pointer w-20 h-20 md:w-30 md:h-30 rounded-full overflow-hidden p-4 bg-slate-200 flex items-center justify-center'>
                  <img src={product?.productImage[0]} alt={product?.category} className='h-full object-scale-down mix-blend-multiply hover:scale-125 transition-all'/>
                </div>
                <p className='text-center text-sm md:text-base  capitalize'>{product?.category}</p>
              </Link>
            )
          })

         )
          
        }
         
        </div>
    </div>
  )
}
