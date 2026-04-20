import React from 'react'
import { CategoryList } from '../components/CategoryList'
import { BannerProduct } from '../components/BannerProduct'
import { HorizantalCardProduct } from '../components/HorizantalCardProduct'
import { VerticalCardProduct } from '../components/VerticalCardProduct'

export const Home = () => {
  return (
    <div>
      <CategoryList/>
      <BannerProduct/>

      <HorizantalCardProduct category={"airpodes"} heading={"Top's Airpodes"} />
     <HorizantalCardProduct category={"earphones"} heading={"Popular's earphone"} />
     <VerticalCardProduct category={"mobiles"} heading={"Mobiles"}/>


    </div>
  )
}
