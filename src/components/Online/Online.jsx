import useOnline from "../../hooks/useOnline";
import React from "react";
export default function Online({children}){
    const{online}=useOnline()
    if(online){
        return children
    }
}