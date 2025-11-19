import { useFormik } from "formik";
import React, { useContext, useState } from "react";
import { CartContext } from "../../context/Cart.context";
import { TokenContext } from "../../context/Token.context";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { toast } from "react-hot-toast";

export default function Checkout(){
    const[payment,setPayment]=useState(null)
    const{cartInfo}=useContext(CartContext)
    const{token}=useContext(TokenContext)
    const navigate =useNavigate()
    async function makeOnlineOrder(values){
            const loading=toast.loading('loading...')
        try {
    const test ={
    shippingAddress: values
    }
        const options={
            url:`https://ecommerce.routemisr.com/api/v1/orders/checkout-session/${cartInfo.cartId}?url=http://localhost:5173`,
              method:'POST',
    data:test,
    headers:{
        token,
    }
        }
        const {data}=await axios.request(options)
    console.log(data)
    toast.success('order added successfully')
   setTimeout(() => {
     location.replace(data.session.url)
   }, 1000);
    } catch (error) {
    console.log(error)
        }finally{
    toast.dismiss(loading)
    }
    }
    
  async function makeCashOrder(values){
    const loading=toast.loading('loading...')
try {
    const test ={
    shippingAddress: values
}
const options ={
    url:`https://ecommerce.routemisr.com/api/v1/orders/${cartInfo.cartId}`,
    method:'POST',
    data:test,
    headers:{
        token,
    }
}
const {data}=await axios.request(options)
console.log(data)
toast.success('order added successfully')
navigate('/allorders')
} catch (error) {
    console.log(error)
}finally{
toast.dismiss(loading)
}
    }
   const formik = useFormik({
        initialValues:{
            city:'',
            phone:'',
            details:'',

        },
        onSubmit : (values)=>{
            if(payment== 'cash'){
                makeCashOrder(values)
            }else{
                makeOnlineOrder(values)
            }
        }
    })
    return(
        <div>
            <h2 className="text-lg font-semibold mt-8">Fill Your Details</h2>
            <form onSubmit={formik.handleSubmit}>
                <div className="my-1">
                    <label htmlFor="">City</label>
                    <input type="text"
                    className="input bg-gray-200 w-full my-3" 
                    name="city"
                    value={formik.values.city}
                    onChange={formik.handleChange}
                        />
                </div>
                  <div className="my-1">
                    <label htmlFor="">Phone</label>
                    <input type="text"
                    className="input bg-gray-200 w-full my-3"
                    name="phone"
                    value={formik.values.phone}
                    onChange={formik.handleChange}/>
                </div>
                  <div className="my-1">
                    <label htmlFor="">Details</label>
                    <input type="text"
                    className="input bg-gray-200 w-full my-3"
                    name="details"
                    value={formik.values.details}
                    onChange={formik.handleChange} />
                </div>
                <button onClick={()=>{setPayment('cash')}} type="submit" className="btn bg-blue-700 my-4">Create Cash Order</button>
                <button onClick={()=>{setPayment('online')}} type="submit" className="btn my-4 mx-4">Create Online Order</button>
            </form>
        </div>
    )
}