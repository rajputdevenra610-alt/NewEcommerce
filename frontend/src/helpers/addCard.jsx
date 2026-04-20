import SummaryApi from "../comman"
import { toast } from 'react-toastify'
const addToCart=async(e, id)=>{

    e?.stopPropagation()
    e?.preventDefault()


    const responce= await fetch(SummaryApi.addToCardProduct.url,{
        method:SummaryApi.addToCardProduct.method,
        credentials:"include",

        headers:{
            "content-type":"application/json"
        },
        body:JSON.stringify({
            productId : id
        }
        )


    })

    const dataResponce= await responce.json()

    if(dataResponce.success)
    {
         toast.success(dataResponce.message)
    }
    
    if(dataResponce.error){
        toast.error(dataResponce.message)
    }


    return dataResponce

}

export default addToCart