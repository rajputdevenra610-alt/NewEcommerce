
import React, { useState } from 'react'
import {CgClose} from 'react-icons/cg'
import ProductCategory from '../helpers/ProductCategory'
import { IoMdCloudUpload } from "react-icons/io";
import uploadImage from '../helpers/uploadImage';
import { DisplayImage } from './DisplayImage';
import { MdDelete } from "react-icons/md";
import SummaryApi from '../comman';
import {toast} from 'react-toastify'
export const AdminEditProduct = ({onClose , productData,onSuccess,fetchData}) => {



const [data ,setData]=useState({
  ...productData,
  productName:productData?.productName,
  brandName:productData?.brandName,
  category:productData?.category,
  productImage: productData?.productImage||[],
  description:productData?.description,
  price:productData?.price,
  sellingPrice:productData?.sellingPrice

})

const [openFullScreenImage , setOpenFullScreenImage]=useState(false);
const [fullScreenImage,setFullScreenImage]=useState("");

 function handleOnchange(e) {
    
  const {name , value}=e.target
  
    setData((preve)=>{
      return{
        ...preve,
        [name]:value
      }
    })

}

const handledeleteImage=async(index)=>
{
  console.log(" index of image " ,index);
   
  const newProductImage=[...data.productImage]
  newProductImage.splice(index,1);
  
    setData((preve)=>{
      return{
        ...preve,
        productImage:newProductImage
      }
    })
  


}
const handleUploadProduct=async(e)=>
{
  const file=e.target.files[0];
 

  const uploadImageCloudinary= await uploadImage(file);

    setData((preve)=>{
      return{
        ...preve,
        productImage:[...preve.productImage,uploadImageCloudinary.url]
      }
    })
  
}


// {handle submit }


const handleSubmit=async(e)=>{
 e.preventDefault()
   
 
 const dataResponce= await fetch(SummaryApi.updateProduct.url,{
  method:SummaryApi.updateProduct.method,
  credentials:'include',
 headers:{
  "content-type":"application/json"
 },
 body:JSON.stringify(data)
 })

 const responseData= await dataResponce.json()

 if(responseData.success)
 {
   toast.success(responseData?.message)
   onClose()
   fetchData()

 }

 
 if(responseData.error)
 {
   toast.error(responseData?.message)
 }

}





  return (
      <div className='bg-slate-200/50 top-0 right-0 left-0 bottom-0  w-full  h-full fixed flex justify-center items-center'>
        <div className='bg-white p-4 rounded  w-full max-w-2xl h-full max-h-[80%] overflow-y-scroll'>
         
         <div className='flex justify-center items-center'>
          <h2 className='font-bold text-1xl'> Edit Product</h2>
          <div className='w-fit ml-auto text-2xl hover:bg-amber-100 cursor-pointer' onClick={()=>onClose(false)}>
             <CgClose/>
          </div>
         </div>

        
        <form className='grid p-4 gap-4  ' onSubmit={handleSubmit}>




            
             <label htmlFor='productName' className='cursor-pointer'>Product Name:</label>
            <input 
            type='text' 
            id='productName'
            name='productName' 
            placeholder='enter Product Name' 
            value={data.productName} 
            onChange={handleOnchange}
            className='p-2 bg-slate-100 border rounded outline-none cursor-pointer'
            />

            <label htmlFor='brandName' className='cursor-pointer'>Brand Name:</label>
            <input 
            type='text' 
            id='brandName'
            name='brandName' 
            placeholder='enter Product Name' 
            value={data.brandName} 
            onChange={handleOnchange}
            className='p-2 bg-slate-100 border rounded outline-none cursor-pointer'
            />
               
            <label htmlFor='category' className='cursor-pointer'>Category:</label>
              <select value={data.category} name='category' onChange={handleOnchange} className='p-2 bg-slate-100 border rounded outline-none'>
                   <option  value={""}  >Select category</option>
              
                  {
                    ProductCategory.map((el , index)=>{
                      return(
                        <option  value={el.value} key={el.value+index}>{el.label}</option>
                      )
                    })
                  }
              </select>

             <label htmlFor='productImage' className='cursor-pointer mt-3'> Product Image:</label>

             <label htmlFor='UploadImageProduct'>
                <div className='p-2 bg-slate-100 w-full border rounded  h-48 flex justify-center items-center'>
                  <div className='text-slate-500 flex justify-center items-center flex-col'>
                      <span className='text-4xl'><IoMdCloudUpload /></span>
                      <p className='text-sm'>Upload Product Image</p>
                        <input type='file'  id='UploadImageProduct' className='hidden' onChange={handleUploadProduct} />
                  </div>
                </div>
                </label>

                <div>
                {
                  data?.productImage[0]?(
                    <div className='flex items-center gap-2'>
                     {
                      data.productImage.map((el,index)=>{
                      return(
                         <div className='relative group'>
                           <img 
                          src={el}
                          width={80}  
                          height={80}  
                          className='bg-slate-100 cursor-pointer'
                          onClick={
                            ()=>{setOpenFullScreenImage(true)
                            setFullScreenImage(el)
                            }
                          }
                          />

                          <div className='absolute bottom-0 right-0 p-1 cursor-pointer text-white bg-red-600 rounded-full hidden group-hover:block' onClick={()=>handledeleteImage(index)}>
                            <MdDelete />
                            </div>
       
                          </div>
                      )
                    })
                     } 
                      </div>
                  ):(
                    <p>Please Upload a image</p>
                  )
                }
               </div>




               <label htmlFor='price' className='cursor-pointer mt-3'> Price:</label>
                <input 
                    type='number' 
                    id='price'
                    name='price'
                    placeholder='enter price' 
                    value={data.price} 
                    onChange={handleOnchange}
                    className='p-2 bg-slate-100 border rounded outline-none cursor-pointer'
                    />

                    <label htmlFor='sellingPrice' className='cursor-pointer mt-3'>sellingPrice:</label>
                  <input 
                    type='number' 
                    id='sellingPrice'
                    name='sellingPrice'
                    placeholder='enter price' 
                    value={data.sellingPrice} 
                    onChange={handleOnchange}
                    className='p-2 bg-slate-100 border rounded outline-none cursor-pointer'
                    />

                       <label htmlFor='description' className='cursor-pointer mt-3'>Description:</label>
                       
                           <textarea
                            className='h-28 bg-slate-100 resize-none'
                             name='description'  
                            value={data.description}
                             onChange={handleOnchange}>

                           </textarea>
                           


           <button className='bg-amber-800 text-white py-2 px-4 rounded cursor-pointer hover:bg-red-500'>Update Product</button>
        </form>




        </div>

        {/* {display image full screen} */}
       {
        openFullScreenImage && (
           <DisplayImage onClose={()=>setOpenFullScreenImage(false)} imgUrl={fullScreenImage} />
        )
       }
    </div>
  )
}
