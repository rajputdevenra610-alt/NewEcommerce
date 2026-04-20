

 const backendDomain="http://localhost:3000"

const SummaryApi={

    signUp:{
        url:`${backendDomain}/api/signup`,
      method :"post"
    },
    signIn:{
        
       url:`${backendDomain}/api/signin`,
       method:"post"
    },
    current_user:{
      url:`${backendDomain}/api/user-details` ,
      method:"get"
    },
    logout_user:{
      url:`${backendDomain}/api/userLogout`,
      method:"get"
    },
 Alluser:{      
       url:`${backendDomain}/api/all-users`,
      method:"get"
    },
    updateUser:{
      url:`${backendDomain}/api/update-user`,
      method:"post"
    },
    uploadProduct:{
       url:`${backendDomain}/api/upload-product`,
       method:"post"

    },
    AllProduct:{
      url:`${backendDomain}/api/get-product`,
      method:"get"
    },
    updateProduct:{
      url:`${backendDomain}/api/update-product`,
      method:"post"
    },
    categoryProduct:{
      url:`${backendDomain}/api/get-categoryProduct`,
      method:"get"
    },
    categoryWiseProduct :{
      url:`${backendDomain}/api/category-product`,
      method:"post"
    }
    ,
    productDetails:{
      url:`${backendDomain}/api/product-details`,
      method:"post"
    }
    ,
     addToCardProduct:{
    url:`${backendDomain}/api/addtocart`,
    method:"post"
    },
    addToCartProductCount:{
      url:`${backendDomain}/api/countAddToCartProduct`,
      method:"get"
    },
    addToCartProductView:{
      url:`${backendDomain}/api/view-card-product`,
      method:"get"
    },
  updateCartProduct:  {
       url:`${backendDomain}/api/update-card-product`,
       method:"post"
    },
    deleteCartProduct:{
      url:`${backendDomain}/api/delete-cart-product`,
      method:"post"
    },
    searchProduct:{
      url:`${backendDomain}/api/Search`,
      method:"get"
    },
    filterProduct:{
      url:`${backendDomain}/api/filter-product`,
      method:"post"
    },
    getCategortName:
    {
      url:`${backendDomain}/api/get_category_name`,
      method:"get"
    },
    getSingleProduct:
    {
      url:`${backendDomain}/api/get_single_product`,
      method:"get"
    },
    PlaceOrderMethod:
    {
      url:`${backendDomain}/api/placeorder`,
      method:"post"
    },
    UserOrders:{
      url:`${backendDomain}/api/userorder`,
      method:"get"
    },
    Allorders:{
      url:`${backendDomain}/api/all-orders`,
      method:"get"
    } ,
    UpdateStatus: {
      url:`${backendDomain}/api/update-status`,
      method:"post"

    },
    Razorpay:{
      url:`${backendDomain}/api/razorpay`,
      method:"post"
    },
    verifyRazorpay:{
      url:`${backendDomain}/api/verify-razorpay`,
      method:"post"
    },
   sendOtp: {
   url:`${backendDomain}/api/send-otp`,

    },
    verifyOtp:{
      url:`${backendDomain}/api/verify-otp`,

    }



}


export default  SummaryApi