import { createContext, useContext, useState } from "react";

 export const TokenContext = createContext(null)

 export const useTokenContext = () => useContext(TokenContext)

 export default function TokenProvider({children}){
  const [token, setToken] = useState(() => localStorage.getItem('token') || null);


  function logOut(){
    setToken(null)
    localStorage.removeItem('token')
 }
    return <TokenContext.Provider value={{token,setToken ,logOut}}>   

    {children}
    </TokenContext.Provider>
}