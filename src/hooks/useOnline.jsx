import { useState } from "react"

export default function useOnline(){
     const[isonline,setIsOnline]=useState(true)
      window.addEventListener('online',function(){
          setIsOnline(true)
      })
       window.addEventListener('offline',function(){
          setIsOnline(false)
      })
      return {online: isonline}
}