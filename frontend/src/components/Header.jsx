import React, { useEffect, useState } from 'react'
import { Logo } from './Logo'
import { CiSearch } from "react-icons/ci";
import { FaUser } from "react-icons/fa";
import { FaCartShopping } from "react-icons/fa6";
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import SummaryApi from '../comman';
import { toast } from 'react-toastify';
import { setUserDetails } from '../store/userSlice';
import ROLE from '../comman/role';
import { useContext } from 'react';
import Context from '../context';



export const Header = () => {

  const user=useSelector(state=>state?.user?.user)
  const dispatch=useDispatch()
  const[menuDisplay ,setMenuDisplay]=useState(false)
 const context=useContext(Context)
  const searchInput=useLocation()
  const URLSearch= new URLSearchParams(searchInput?.search)
  const searchQuery=URLSearch.getAll("q")
   const [search , setSearch]=useState(searchQuery)
  const { fetchUserAddToCart } = useContext(Context)
    
  // const [search , setSearch]=useState(searchInput?.search.split("=")[1])

  console.log("header me --" ,searchInput?.search.split("=")[1])


 const navigate=useNavigate()

  const handleLogout=async()=>{

    const fetchData=await fetch(SummaryApi.logout_user.url,{
      method:SummaryApi.logout_user.method,
      credentials:'include'
    })

    const data=await fetchData.json()

    if(data.success)
    {
      toast.success(data.message)
      dispatch(setUserDetails(null))
      fetchUserAddToCart()
    }
    if(data.error)
    {
      toast.error(data.error)
    }

  }

  
  const handleSearch=(e)=>{
    const {value}=e.target
    setSearch(value)
    if(value)
    {
      navigate(`/search?q=${value}`)
    }
    else
    {
      navigate(`/`)
    }
  }

  useEffect(()=>{
    fetchUserAddToCart()
  },[context?.count])

  return (
  <header className='h-16 shadow-md fixed w-full z-40 bg-[#dadce6]'>
    <div className=' h-full container mx-auto flex items-center px-4 justify-between'>
      <div className='font-bold '>
        <Link to={"/"} className='border:none'>
        {/* <Logo w={100} h={60}/> */}
        Devendra Singh Rajput
        </Link>
      </div>
        
         <div className=' hidden lg:flex  items-center w-full justify-between max-w-sm border rounded-full focus-within:shadow pl-2'>
         <input type='text' placeholder='search a specifice items' className='w-full outline-none ' onChange={handleSearch}  value={search}/>
         <div className='text-lg min-w-[50px] h-8 bg-red-600 flex items-center justify-center rounded-r-full text-white'>
          <CiSearch />
         </div>
         </div>



         <div className='flex items-center justify-between gap-7'>
         
        <div className='relative flex justify-center'>
          
                     {
                      user?._id&&(
                         <div className='text-3xl cursor-pointer ' onClick={()=>setMenuDisplay(preve=>!preve)}>
                        {
                                user?.profilepic ? (
                                 <img
                                          src={user?.profilepic || "/default-user.png"}
                                          alt={user?.name}
                                          className="w-10 h-10 rounded-full object-cover"
                                          onError={(e) => {
                                            e.currentTarget.onerror = null; // infinite loop prevent
                                            e.currentTarget.src = "/default-user.png";
                                          }}
                                        />
                                ) :user?.name ?(
                                    <p className='text-sm' >Hey, {user?.name}</p>
                                ): (
                                  <FaUser />
                                )
                          }
                    </div>
                      )
                     }
                   {
                     menuDisplay &&(
                      <div className="absolute right-0 mt-14 w-48 bg-white shadow-lg rounded-lg border z-50">
        
        <nav className="flex flex-col text-sm">

          {
            user?.role === ROLE.ADMIN ? (
              <>
                <Link
                  to="/admin-panel/all-products"
                  className="px-4 py-2 hover:bg-gray-100"
                  onClick={() => setMenuDisplay(false)}
                >
                  All Products
                </Link>

                <Link
                  to="/admin-panel/all-orders"
                  className="px-4 py-2 hover:bg-gray-100"
                  onClick={() => setMenuDisplay(false)}
                >
                  All Orders
                </Link>

                <Link
                  to="/admin-panel/all-users"
                  className="px-4 py-2 hover:bg-gray-100"
                  onClick={() => setMenuDisplay(false)}
                >
                  All Users
                </Link>
              </>
            ) : (
              <>
                <Link
                  to="/orderpage"
                  className="px-4 py-2 hover:bg-gray-100"
                  onClick={() => setMenuDisplay(false)}
                >
                  My Orders
                </Link>

                <Link
                  to="/contact"
                  className="px-4 py-2 hover:bg-gray-100"
                  onClick={() => setMenuDisplay(false)}
                >
                  Contact
                </Link>
              </>
            )
          }

          {/* Logout */}
          <button
            onClick={handleLogout}
            className="px-4 py-2 text-left text-red-500 hover:bg-red-50"
          >
            Logout
          </button>

        </nav>
      </div>
                     )
                   }

        </div>

          
          <Link to={"/cart"} className='text-3xl relative cursor-pointer'>
            <span><FaCartShopping /></span>
            <div className='bg-red-600 text-white w-5 p-1 h-5 rounded-full flex  items-center justify-center absolute -top-2 -right-2 '>
              <p className='text-sm'>{context?.count}</p>
            </div>
          </Link>


          <div>
            
            {
            user?._id?(
                <Link to={"/"} onClick={handleLogout} className='bg-red-600 px-2 py-1 rounded-full text-white hover:bg-red-500 cursor-pointer' >Log Out</Link>
            ):(
            <Link to={"/login"} className='bg-red-600 px-2 py-1 rounded-full text-white hover:bg-red-500 cursor-pointer'>Login</Link>
            )
          }
          </div>

         </div>
    </div>
  </header>
  )
}
