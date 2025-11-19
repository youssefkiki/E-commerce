import React, { useContext } from "react";
import { Navigate } from "react-router-dom";
import {  useTokenContext } from "../../context/Token.context";
export default function ProtectedRoutes({children}){
    
  let{token}= useTokenContext()

    if(token){
        return children 
    }else{
        return <Navigate to={'/login'}/>
    }
}