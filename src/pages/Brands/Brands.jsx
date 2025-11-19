import axios from "axios";
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
export default function Brands(){
    const[brands,setBrands]=useState(null)

  
    async function getallbrands(){
      try {
        const {data} =
           await axios.get('https://ecommerce.routemisr.com/api/v1/brands');
        setBrands(data.data)
        console.log(data.data)
      } catch (error) {
        console.log(error)
      }
        }
    useEffect(()=>{
        getallbrands()
    },[])


    return (
        <>
             <div className="max-w-7xl mx-auto px-4 py-10">
      <h2 className="text-3xl font-bold mb-6 text-center">Our Brands</h2>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-5">
        {brands?.map((brand) => (
          <div
            key={brand._id}
            className="border border-gray-300 p-5 rounded-xl hover:shadow-lg transition"
          >
            <img
              src={brand.image}
              alt={brand.name}
              className="h-20 mx-auto object-contain"
            />

            <div className="mt-3 text-center">
              <h3 className="font-medium">{brand.name}</h3>
             <Link to={`/brands/${brand._id}`}>
            <button className="btn bg-mainColor text-white mt-2 px-3 py-1 rounded-md">
                  Read More
                 </button>
            </Link>
            </div>

          </div>
        ))}
      </div>
    </div>  
       </>
    )
}