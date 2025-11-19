import axios from "axios";
import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import Loading from "../../components/Loading/Loading";
import Card from "../../components/card/card";
export default function BrandsDetails(){
    const[brando,setBrando]=useState(null)
    const[products,setProducts]=useState([])
    const {id}=useParams()
async function getspecificbrands(){
    try {
          const {data}= await axios.get(`https://ecommerce.routemisr.com/api/v1/brands/${id}`)
          setBrando(data.data)
    } catch (error) {
        console.log(error)
    } 
}
async function getspecificProducts(){
      const res = await axios.get(`https://ecommerce.routemisr.com/api/v1/products?brand=${id}`);
  setProducts(res.data.data);
}
useEffect(()=>{
getspecificbrands()
getspecificProducts()
},[id])
if (!brando) {
  return <h2 className="text-center py-10 text-xl"><Loading/></h2>;
}
   return (
  <div className="max-w-7xl mx-auto px-4 py-10">

  

    {/* ⭐ Place the products section here ⭐ */}
    <h2 className="text-2xl font-bold my-6">
      Products from {brando.name}
    </h2>

    {products.length > 0 ? (
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {products.map((product) => (
          <Card key={product._id} {...product} />
        ))}
      </div>
    ) : (
      <h3 className="text-gray-500 text-center mt-4">
        No products found for this brand.
      </h3>
    )}

  </div>
);

}