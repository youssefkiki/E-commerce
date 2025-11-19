import axios from "axios";
import { useFormik } from "formik";
import React, { useState } from "react";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import { number, object, string, ref } from "yup"; 

export default function Register() {
 const passRegex = /^[A-Z][A-Za-z0-9@#$%^&*!]{5,}$/;
  const phoneRegex = /^(\+2){0,1}01[0125][0-9]{8}$/;
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
   //chaining
  const validationSchema = object({
    name: string()
      .required("Name is required")
      .min(3, "Name must be at least 3 characters")
      .max(20, "Name must be 20 characters max"),
    email: string()
      .required("Email is required")
      .email("Email must be valid"),
    password: string()
      .required("Password is required")
      .matches(passRegex, "Password must start with a capital letter and be 6+ chars"),
    rePassword: string()
      .required("Confirm password is required")
      .oneOf([ref("password")], "Passwords do not match"),
    phone: string()
      .required("Phone is required")
      .matches(phoneRegex, "Phone must be Egyptian"),
  });

 const formik = useFormik({
    initialValues: {
      name: "",
      email: "",
      password: "",
      rePassword: "",
      phone: "",
    },
    validationSchema,
    onSubmit: sendDataToRegister,
  });

     async function sendDataToRegister(values) {
    const loadingToast = toast.loading("Registering...");
    setLoading(true);
        try{
            setError(null)
        const options ={
        url:'https://ecommerce.routemisr.com/api/v1/auth/signup',
       method:'POST',
       data:values   
    }
      const {data}=await axios.request(options)
    toast.success("Registered successfully!");
      console.log(data);

      setTimeout(() => navigate("/login"), 1500);
     } catch (err) {
      const msg = err.response?.data?.message || "Registration failed";
      setError(msg);
      toast.error(msg);
    } finally {
      toast.dismiss(loadingToast);
      setLoading(false);
    }
  }

    return (
        <div>
            <h1 className="text-2xl">register form</h1>
        {error && <p className="text-red-500 text-lg mb-3">{error}</p>}
            <form onSubmit={formik.handleSubmit} >
                <div className="py-5 space-y-5">
                    <label htmlFor="">username</label>
                    <input type="text" className="input bg-slate-100 w-full" 
                    name='name'
                    value={formik.values.name}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    />
                    {formik.errors.name && formik.touched.name && <p className="text-red-500 font-semibold my-4">{formik.errors.name}</p>}
                </div>
                  <div>
                    <label htmlFor="">email</label>
                    <input type="email" className="input bg-slate-100 w-full" 
                    name='email'
                    value={formik.values.email}
                    onChange={formik.handleChange} 
                    onBlur={formik.handleBlur}
                    />
                    {formik.errors.email && formik.touched.email && <p className="text-red-500 font-semibold my-4">{formik.errors.email}</p>}
                </div>
                  <div>
                    <label htmlFor="">phone</label>
                    <input type="text" className="input bg-slate-100 w-full" 
                    name='phone'
                    value={formik.values.phone}
                    onChange={formik.handleChange}
                     onBlur={formik.handleBlur}
                     />    
                    {formik.errors.phone && formik.touched.phone && <p className="text-red-500 font-semibold my-4">{formik.errors.phone}</p>}
                </div>
                  <div>
                    <label htmlFor="">password</label>
                    <input type="password" className="input bg-slate-100 w-full" 
                    name='password'
                    value={formik.values.password}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    />
                    {formik.errors.password && formik.touched.password && <p className="text-red-500 font-semibold my-4">{formik.errors.password}</p>}
                </div>
                  <div>
                    <label htmlFor="">confirm password</label>
                    <input type="password" className="input bg-slate-100 w-full" 
                    name='rePassword'
                    value={formik.values.rePassword}
                    onChange={formik.handleChange} 
                    onBlur={formik.handleBlur}
                    />
                    {formik.errors.rePassword && formik.touched.rePassword && <p className="text-red-500 font-semibold my-4">{formik.errors.rePassword}</p>}
                </div>
                <button disabled={loading} type="submit" className="btn my-4">Register</button>
            </form>
          
        </div>
    )
}