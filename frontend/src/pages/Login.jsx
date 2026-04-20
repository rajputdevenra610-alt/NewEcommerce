import React, { useContext, useState } from 'react'
import LoginIcons from '../assets/signin.gif'
import {FaEye, FaEyeSlash} from 'react-icons/fa'
import { Link, useNavigate } from 'react-router-dom';
import SummaryApi from '../comman';
import { toast } from 'react-toastify';
import Context from '../context';
import { FcGoogle } from "react-icons/fc";
export const Login = () => {

  const [showPassword ,SetShowPassword]=useState(0);
  const [data , setData]=useState({
    email:"",
    password:""
  })

const navigate=useNavigate();
const {fetchUserDetails,fetchUserAddToCart}=useContext(Context)



   const handleOnChange=(e)=>{

    const {name , value}=e.target

    setData((preve)=>{

      return{
        ...preve,
        [name]:value
      }

    })
   }

   const handlesubmit=async(e)=>{
    e.preventDefault();

    const dataResponce=await fetch(SummaryApi.signIn.url,{

      method:SummaryApi.signIn.method,
      credentials:'include',
     headers:{
            "content-type":"application/json"

          },
      body:JSON.stringify(data)
    })
    const dataApi=await dataResponce.json();

    if(dataApi.success){
      toast.success(dataApi.message)
     fetchUserDetails();   // ✅ wait
  fetchUserAddToCart();
      navigate('/')
     
     
    }
    
    if(dataApi.error){
      toast.error(dataApi.message)
    
    }

    
   }

   






  return (
    <section className=" " id="login">
      <div className="mx-auto container p-4 mt-10">
        <div className="bg-white max-w-sm py-5 w-full p-2 mx-auto ">
          <div className="w-20 h-20 mx-auto ">
            <img src={LoginIcons} alt="login icons" />
          </div>

          <form className="pt-6 flex flex-col gap-2" onSubmit={handlesubmit}>
            <div className="grid ">
              <label>Email:</label>
              <div className="bg-slate-100 p-2">
                <input
                  type="text"
                  placeholder="Enter email"
                  name="email"
                  value={data.email}
                  onChange={handleOnChange}
                  className="w-full h-full outline-none  bg-transparent "
                />
              </div>
            </div>

            <div className="">
              <label>Password:</label>
              <div className="bg-slate-100 p-2 flex  ">
                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter password"
                  name="password"
                  value={data.password}
                  onChange={handleOnChange}
                  className="w-full h-full outline-none  bg-transparent "
                />
                <div
                  className=" cursor-pointer"
                  onClick={() => SetShowPassword((preve) => !preve)}
                >
                  <span>{showPassword ? <FaEyeSlash /> : <FaEye />}</span>
                </div>
              </div>
              <Link
                to={"/forgot-password"}
                className="block w-fit ml-auto hover:underline cursor-pointor  hover:text-blue-500"
              >
                Forgot Password ?
              </Link>
            </div>

            <button className="bg-amber-900 text-white px-6 py-2 w-full max-w-[150px] rounded-full hover:scale-110 transition-all mx-auto block mt-6 cursor-pointer">
              {" "}
              Login
            </button>
          </form>
          <div className="flex justify-center items-center mt-4">
            <button onClick={()=>window.open("http://localhost:3000/auth/google","_self")} className="flex items-center gap-3 bg-white hover:bg-gray-100 text-gray-800 px-6 py-3 rounded-full shadow-md border transition duration-200">
              <FcGoogle className="text-2xl" />

              <p className="text-lg font-medium">Login with Google</p>
            </button>
          </div>
          <p className="mt-8">
            Don't have account ?{" "}
            <Link to={"/sign-up"} className="text-blue-500 underline">
              Create account
            </Link>
          </p>
          <p className="">
            Login with OTP ?{" "}
            <Link to={"/email-with-otp"} className="text-blue-500 underline">
              Login
            </Link>
          </p>

        </div>
      </div>
    </section>
  );
}
