import React from 'react'
import { useEffect } from 'react'
import { useState } from 'react'
import SummaryApi from '../comman'
import { toast } from 'react-toastify'
import moment from 'moment'
import { MdEdit } from "react-icons/md";
import { ChangeUserRole } from '../components/ChangeUserRole'
export const AllUsers = () => {

  const[allUser ,setAllUsers]=useState([])
  const[openUpdateRole , setOpenUpdateRole]=useState(false)
 const[updateUserDetails ,setUpdateUserDetails]=useState({
  name:"",
  email:"",
  role:"",
  _id:""
 })
  const fetchAllUsers =async()=>{

    const fetchData= await fetch(SummaryApi.Alluser.url,{
      method:SummaryApi.Alluser.method,
      credentials:'include'
    })
  
    const dataResponse =await fetchData.json();
     
    if(dataResponse.success){
      // toast.success(dataResponse.message);
     setAllUsers(dataResponse.data)
    }
   
    
   
   

  }



  useEffect(()=>{

    fetchAllUsers()

  },[])

  return (
    <div className='bg-white' >
         <table className='w-full  border text-center font-medium'>
          <thead className='bg-white border'>
            <tr className='border'>
                <th className='border bg-black text-white'>Sr.</th>
                <th  className='border bg-black text-white'>Name</th>
                <th  className='border bg-black text-white'>Email</th>
                <th  className='border bg-black text-white'>Role</th>
                <th  className='border bg-black text-white'>Created date</th>
                <th  className='border bg-black text-white'>Action</th>
            </tr>
          </thead>
          <tbody className=''>
            { 
             allUser.map((el , index)=>{
               return (
                <tr className=''>
                  <td  className='border'>{index+1}</td>
                   <td  className='border'>{el?.name}</td>
                    <td  className='border'>{el?.email}</td>
                     <td  className='border'>{el?.role}</td>
                      <td  className='border'>{moment(el?.createdAt).format('ll')}</td>
                     <td>
                      <button className='cursor-pointer bg-amber-50 p-2 rounded-full hover:bg-amber-600 hover:text-white' 
                      onClick={() => {
                        
                        setUpdateUserDetails(el)
                        setOpenUpdateRole(true)

                      } }
 ><MdEdit /></button>
                     </td>
                </tr>
               )
             })

            }
          </tbody>
          
         </table>
         {
             openUpdateRole&&(
             <ChangeUserRole  Onclose={()=>setOpenUpdateRole(false)}
             name={updateUserDetails.name}
             email={updateUserDetails.email}
             role={updateUserDetails.role}
             userId={updateUserDetails._id}
             callFunc={fetchAllUsers}/>
             )

         }
    </div>
    
  )
}
