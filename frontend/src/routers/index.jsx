import {createBrowserRouter} from 'react-router-dom'
import App from '../App'
import { Home } from '../pages/Home'
import { Login } from '../pages/Login'
import { ForgotPassword } from '../pages/ForgotPassword'
import { SignAccount } from '../pages/SignAccount'
import { AdminPanel } from '../pages/AdminPanel'

import { AllProducts } from '../pages/AllProducts'
import { AllUsers } from '../pages/AllUsers'

import { ProductDetails } from '../pages/ProductDetails'
import { Cards } from '../pages/Cards'
import { SearchProduct } from '../pages/SearchProduct'
import  {ProductCategoryAll}  from '../pages/ProductCategory'

import PlaceOrder  from '../pages/placeOrder'
import { OrderPage } from '../pages/orderPage'
import { AllOrder } from '../pages/AllOrder'
import NotFoundPage from '../pages/NotFoundPage'
import { AuthGoogle } from '../pages/authGoogle'
import EmailWithLogin from '../pages/EmailWithLogin'

const router=createBrowserRouter([
     {
        path:"/",
        element:<App/>,
        children:[
            {
                path:"",
                element:<Home/>
            },
            {
                path:"login",
                element:<Login/>
            },
            {
                 path:"email-with-otp",
                 element:<EmailWithLogin/>
            },
            {
                path:"auth-success",
                element:<AuthGoogle/>
            },
            {
                path:"forgot-password",
                element:<ForgotPassword/>
            } ,
            {
                path:"sign-up",
               element:<SignAccount/>
            },
           {
               path:"product-category",
               element:<ProductCategoryAll/>
           },
           {
             path:"product/:id",
             element:<ProductDetails/>
           },
           {
            path:"cart",
            element:<Cards/>
           },
           {
              path:"search",
              element:<SearchProduct/>
           },
           {
            path:"placeorder",
            element:<PlaceOrder/>

           },
           {
              path:"orderpage",
              element:<OrderPage/>
           },
            {
               path:"admin-panel",
               element:<AdminPanel/>,
               children:[
                
                      {
                        path:"all-products",
                        element:<AllProducts/>
                        },
                        {
                            path:"all-users",
                            element:<AllUsers/>
                        },
                        {
                            path:"all-orders",
                            element:<AllOrder/>
                        }

                
               ]
            },
            {
                path:"*",
                element:<NotFoundPage/>
            }
           
           
          
           
        ]
     }
])

export default router