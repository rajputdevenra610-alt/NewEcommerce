import React, { useEffect, useState } from 'react'
import { data, useLocation, useParams } from 'react-router-dom'
import SummaryApi from '../comman'
import VerticalCard from '../components/VarticalCard'

export const SearchProduct = () => {

    const query= useLocation()
    const [data ,setData]=useState([])
    const [loading , setLoading]=useState(false)


    console.log("query -----" ,query.search)


    const fetchProduct=async()=>{
        setLoading(true)
        const responce= await fetch(SummaryApi.searchProduct.url+query.search)
        const dataResponse= await responce.json()
          setLoading(false)

          setData(dataResponse.data)
        console.log("dataResponse------" ,dataResponse);
    }

    useEffect(()=>{
        fetchProduct()
    },[query])



  return (
    <div className='container mx-auto p-4'>
      {
        loading && (
          <p className='text-lg text-center'>Loading ...</p>
        )
      }
 
      <p className='text-lg font-semibold my-3'>Search Results : {data.length}</p>

      {
        data.length === 0 && !loading && (
           <p className='bg-white text-lg text-center p-4'>No Data Found....</p>
        )
      }


      {
        data.length !==0 && !loading && (
          <VerticalCard loading={ loading} data={data}/>
        )
      }

    </div>
  
  )
}
