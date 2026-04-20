import React from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { FaUser } from "react-icons/fa";
import { Link, Outlet, useNavigate } from 'react-router-dom';
import { ChangeUserRole } from '../components/ChangeUserRole';
import { useEffect } from 'react';
import ROLE from '../comman/role';
export const AdminPanel = () => {
 
  const user=useSelector(state=>state?.user?.user)
  const navigate=useNavigate()


  useEffect(()=>{

       if(user?.role !== ROLE.ADMIN)
       {
         navigate("/")
       }
  },[user])




  return (
    <div className='min-h-[calc(100vh-120px)] md:flex hidden'>

        <aside className='bg-white min-h-full w-full max-w-60 customShadow'  >
           <div className='h-32 flex justify-center items-center flex-col'>
                  <div className='text-5xl cursor-pointer relative flex justify-center '>
                                         {
                                                 user?.profilepic ? (
                                                   <img
                                                     src={user?.profilepic}
                                                     className='w-20 h-20 rounded-full object-cover'
                                                     alt={user?.name}
                                                   />
                                                 ) :user?.name ?(
                                                     <p className='text-sm' >Hey, {user?.name}</p>
                                                 ): (
                                                   <FaUser />
                                                 )
                                           }
                                     </div>
                                     <p className='font-bold capitalize'>{user?.name}</p>
                                      <p className='text-sm' >{user?.role}</p>

                              </div>


                          {/**navigation  */}

                        <div>
                              <nav className='grid p-4'>
                                <Link to={"all-users"} className='px-2 py-1 hover:bg-slate-100'>All users</Link>
                                <Link to={"all-products"}  className='px-2 py-1 hover:bg-slate-100' >All products</Link>
                                <Link to={"all-orders"}  className='px-2 py-1 hover:bg-slate-100' >All orders</Link>
                         
                              </nav>

                        </div>
        </aside>
        <main className='w-full h-full p-4'>
            <Outlet/>
        </main> 
      
      
    </div>
  )
}
