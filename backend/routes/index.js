

const express=require("express")

const router=express.Router();
const passport=require('passport')
const userSingUpController=require("../controler/userSingUp");
const userSingInController = require("../controler/userSingin");
const userDetailController = require("../controler/userDetail");
const authToken = require("../middleware/authToken");
const userLogOut = require("../controler/userLogOut");
const AllUser = require("../controler/AllUser");
const updateUser = require("../controler/UpdateUser");
const UploadProductController = require("../controler/UploadProduct");
const { default: getProductController } = require("../controler/getAllProduct");
const updateProductController = require("../controler/Updateproduct");
const getCategoryProduct = require("../controler/getCategoryProductOne");
const getCategoryProductWise = require("../controler/gateCategoryWiseProduct");
const getProductDtails = require("../controler/getProductDetails");
const addToCartController = require("../controler/addToCardController");
const countAddToCartProduct = require("../controler/CountAddToCardProduct");
const  addToCartViewProduct  = require("../controler/addToCartViewProduct");
const updateAddToCartProduct = require("../controler/upadateAddToCardProduct");
const deleteAddToCardProduct = require("../controler/deleteAddToCardProduct");
const SearchProduct = require("../controler/SearchProduct");
const filterProductController = require("../controler/filterProduct");
const  getCategoryForFilterController = require("../controler/getCategoryForFilter");
const getSingleProductController = require("../controler/getSingleProduct");
const { default: placeOrderController, userOrder, allOrder, updateStatus, placeOrderRazorpay, verifyRazorpay } = require("../controler/orderController");
const { sendOtp } = require("../controler/sendOtp");
const { verifyOtp } = require("../controler/verifyOtp");

//user
router.post("/signup",userSingUpController)
router.post("/signin",userSingInController);
router.get("/user-details",authToken,userDetailController)
router.get("/userLogout",userLogOut);
router.post("/razorpay",authToken,placeOrderRazorpay)
router.post("/verify-razorpay",authToken,verifyRazorpay)
//admin-panel
router.get("/all-users",authToken,AllUser);
router.post("/update-user",authToken,updateUser)
router.get("/all-orders",authToken,allOrder)
router.post("/update-status",authToken,updateStatus)
                                      


//product 
router.post("/upload-product",authToken,UploadProductController)
router.get("/get-product",getProductController)
router.post("/update-product" ,authToken ,updateProductController)
router.get("/get-categoryProduct",getCategoryProduct)
router.post("/category-product",getCategoryProductWise)
router.post("/product-details",getProductDtails)
router.get("/Search",SearchProduct)
router.post("/filter-product",filterProductController)



//new route
router.get("/get_category_name",getCategoryForFilterController)
router.get("/get_single_product",getSingleProductController)
//add To Card

router.post("/addtocart",authToken, addToCartController)
router.get("/countAddToCartProduct",authToken, countAddToCartProduct)
router.get("/view-card-product",authToken, addToCartViewProduct)
router.post("/update-card-product",authToken,updateAddToCartProduct)
router.post("/delete-cart-product",authToken,deleteAddToCardProduct)

// place order routes
router.post("/placeorder",authToken,placeOrderController)
router.get("/userorder",authToken,userOrder)



router.post("/send-otp", sendOtp);
router.post("/verify-otp", verifyOtp);


module.exports=router