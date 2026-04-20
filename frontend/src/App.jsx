
import './App.css'
import { Header } from './components/Header'
import { Footer } from './components/Footer'
import { data, Outlet } from 'react-router-dom'
import { ToastContainer ,toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { useEffect } from 'react';
import SummaryApi from './comman';
import Context from './context';
import { useDispatch } from 'react-redux';
import { setUserDetails } from './store/userSlice';
import { useState } from 'react';

function App() {
  
      
    const dispatch=useDispatch()
    const [count , setCount]=useState(0);

    const fetchUserDetails=async()=>{
          
      const dataResponce =await fetch(SummaryApi.current_user.url,{
            method:SummaryApi.current_user.method,
            credentials:'include'
      });


      const dataApi= await dataResponce.json()

        if(dataApi.success)
        {
          dispatch(setUserDetails(dataApi.data))
        }

  console.log("user details ", dataApi)
    }
    
    const fetchUserAddToCart=async()=>{

      const dataResponce =await fetch(SummaryApi.addToCartProductCount.url,{
            method:SummaryApi.addToCartProductCount.method,
            credentials:'include' 
      });


      const data= await dataResponce.json()

        if (data.success) {
         setCount(data.data.count);
      } else {
         setCount(0);
      }

    }


    console.log("count-----", count);
    useEffect (()=>{

      // user details
    fetchUserDetails();
    //user add count 
    fetchUserAddToCart();

    },[])


  return (
  <>
  <Context.Provider value={{
    fetchUserDetails,
    count,
    fetchUserAddToCart
  }}>

  <div className="flex flex-col min-h-screen">

    <ToastContainer position="top-center" />

    <Header />

    <main className="flex-grow pt-16">
      <Outlet />
    </main>

    <Footer />

  </div>

  </Context.Provider>
</>
  )
}

export default App
