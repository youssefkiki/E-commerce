import axios from "axios";
import { useFormik } from "formik";
import React, { useContext, useState } from "react";
import toast from "react-hot-toast";
import {  object, string } from "yup"; 
import { useNavigate } from "react-router-dom";
import { Eye } from "lucide-react";
import {  useTokenContext } from "../../context/Token.context";



export default function Login(){
 const passRegex = /^[A-Z][A-Za-z0-9@#$%^&*!]{5,}$/;
 const [error, setError] = useState(null);
  const navigate = useNavigate();
  const[passType,setPassType]=useState(true);
 const{setToken}= useTokenContext()
 
      const validationSchema = object({
        email: string()
          .required("Email is required")
          .email("Email must be valid"),
        password: string()
          .required("Password is required")
          .matches(passRegex, "Password must start with a capital letter and be 6+ chars"),
      })
     const formik =  useFormik({
        initialValues:{
            email:'',
            password:'',
        },
       onSubmit:sendDataToLogin,
       validationSchema,
        
    })
   async function sendDataToLogin(values){
    const loadingToast = toast.loading("logging...");
    try{
        setError(null)
   const options={  
        url:'https://ecommerce.routemisr.com/api/v1/auth/signin',
        method :'POST',
        data:values
     }
     const{data}=await axios.request(options)
     if(data.message === 'success'){
        toast.success('tmam')
      localStorage.setItem('token',data.token)
      setToken(data.token)
      setTimeout(() => navigate("/home"), 1500);
     }
   
    }catch(error){
        console.log(error)
         toast.error('msh tmam')
        setError(error.response.data.message)
    } finally{
        toast.dismiss(loadingToast)
    }}
    return (
        <div className="py-40">
            <h1 className="text-3xl">login Form</h1>
             {error && <p className="text-red-500 text-lg mb-3">{error}</p>}
            <form onSubmit={formik.handleSubmit}>
                  
                  <div>
                    <label htmlFor="">email</label>
                    <input type="email" className="input bg-slate-100 w-full"
                    name="email"
                    value={formik.values.email}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    />
                 {formik.errors.email && formik.touched.email && <p className="text-red-500 font-semibold my-4">{formik.errors.email}</p>}
              </div>
              <div>
                <label htmlFor="">password</label>
                  <div className="relative">
                    <input type={passType ? 'password' :'text'} 
                    className="input bg-slate-100 w-full"
                     name="password"
                    value={formik.values.password}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    />
                    <Eye className="absolute right-4 top-[20%] cursor-pointer" 
 onClick={()=>{setPassType(!passType)}}/>
                      </div>
                      {formik.errors.password && formik.touched.password && <p className="text-red-500 font-semibold my-4">{formik.errors.password}</p>}
                   </div> 
                <button  type="submit" className="btn my-4">LogIn</button>
            </form>
        </div>
    )
}