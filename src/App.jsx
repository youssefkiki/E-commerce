import { createBrowserRouter, RouterProvider } from "react-router-dom"
import Login from "./pages/login/login"
import Register from "./pages/register/register"
import Home from "./pages/home/home"
// import Navbar from "./components/navbar/navbar"
import Layout from "./components/layout/layout"
import { Toaster } from "react-hot-toast"
import ProtectedRoutes from "./components/ProtectedRoutes/ProtectedRoutes"
import GuardRoute from "./components/GuardRoute/GuardRoute"
import TokenProvider from "./context/Token.context"
import CartProvider from "./context/Cart.context"
import Cart from "./pages/Cart/Cart"
import ProductDetails from "./pages/login/ProductDetails/ProductDetails"
import Checkout from "./components/CheckOut/CheckOut"
import Orders from "./pages/Orders/Orders"
import { QueryClient, QueryClientProvider } from "@tanstack/react-query"
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import Products from "./pages/Products/Products"
import Brands from "./pages/Brands/Brands"
import BrandsDetails from "./pages/BrandsDetails/BrandsDetails"

//protected routes
const rout= createBrowserRouter([
  {
    path:'',element:<ProtectedRoutes> <Layout/> </ProtectedRoutes>,children:[
    {path:'home',element: <Home/> },
    {path :'products',element:<Products/> },
    {path :'Cart',element:<Cart/> },
    {path:'product/:id',element:<ProductDetails/>},
    {path:'Checkout',element:<Checkout />},
     {path:'allorders',element:<Orders />},
      {path:'brands',element:<Brands/>},
      {path:'brands/:id',element:<BrandsDetails/>},
    ]
  },
  {
    path:'', element: <GuardRoute> <Layout/> </GuardRoute>, children :[
    {path:'login',element:<Login/>},
    {path:'register',element:<Register/>},
  
    ]
  }
])

const x= new QueryClient
function App() {

  return (
    <>
    {/* provide data to all its children  */}
     <QueryClientProvider client={x}>
         <TokenProvider>
      <CartProvider>
       <RouterProvider router={rout}></RouterProvider>
      <Toaster/>
       </CartProvider>
         </TokenProvider>
 <ReactQueryDevtools initialIsOpen={false} />
  
   </QueryClientProvider>
 

    </>
  )
}

export default App
