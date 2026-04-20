import React from 'react'
import ROLE from '../comman/role'
import { IoMdClose } from "react-icons/io";
import { useState } from 'react';
import SummaryApi from '../comman';
import { toast } from 'react-toastify';


export const ChangeUserRole = ({name,email, role ,userId ,Onclose,callFunc}) => {


const[userRoll , setUserRoll]=useState(role);

const handleOnChaneSelect=(e)=>{
    setUserRoll(e.target.value)

    console.log(e.target.value)
}


const updateUserRole = async()=>{
  
    const fetchUser= await fetch(SummaryApi.updateUser.url,{
        method:SummaryApi.updateUser.method,
        credentials:"include",
        headers:{
            "content-type":"application/json"
        },
        body:JSON.stringify({
            userId:userId,
            role:userRoll
        })
    })
      
  
    const responseData= await fetchUser.json()

     if(responseData.success)
     {
        toast.success(responseData.message)
        Onclose()
        callFunc()
     }

}

    
  return (

    <div className='fixed top-0 bottom-0 left-0 right-0 w-full h-full z-10 flex justify-between items-center bg-slate-200/50'>
        
        <div className='mx-auto bg-white shadow-md p-4 w-full max-w-sm'>

               
           <button className='flex ml-auto cursor-pointer' onClick={Onclose}>
            <IoMdClose />
           </button>

           <h1 className='pb-4 text-lg font-medium' >Change User Role</h1>

           <p>Name: {name}</p>
           <p>Email:{email}</p>
            
            <div className='flex justify-between items-center my-4' value={userRoll} onChange={handleOnChaneSelect} >  
                <p>Role:</p>   
                    <select>
             
                        {
                            Object.values(ROLE).map(el=>{
                                return (
                                    <option value={el} key={el}>{el} </option>
                                )
                            })
                        }
                    </select>
            </div>

            <button className='w-fit block border rounded-full text-white bg-amber-600 py-2 px-2 mx-auto hover:bg-amber-500 cursor-pointer' onClick={updateUserRole} >Change Role</button>
        </div>
    </div>
  )
}
