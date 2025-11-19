import React, { useEffect, useState } from "react";
import axios from "axios";
import "swiper/css";
import { Swiper, SwiperSlide } from "swiper/react";
import Loading from "../Loading/Loading";
import { useQuery } from "@tanstack/react-query";

export default function CategorySlider() {


  async function getAllCategories() {
    const options ={
      url:'https://ecommerce.routemisr.com/api/v1/categories',
      method:'get'
    }
    return await axios.request(options)
  }
 const{data,isLoading}= useQuery({
   queryKey:['category'],
   queryFn:getAllCategories,
   staleTime:60*60*1000,
   refetchOnMount:true
 })
if(isLoading){
  return  <Loading />
}

  return (
     <>
      <h2 className="text-xl font-semibold mb-4">Shop all categories</h2>

    
          <Swiper
        loop={true}
        loopFillGroupWithBlank={true}
        spaceBetween={10}
        slidesPerGroup={1} 
        centeredSlides={false}
        breakpoints={{
          320: { slidesPerView: 2 },
          640: { slidesPerView: 3 },
          1024: { slidesPerView: 6 },
          1280: { slidesPerView: 6 },
        }}
       
      >

          {data?.data?.data?.map((category) => 
            <SwiperSlide key={category._id} >
              <img
                src={category.image}
                alt={category.name}
                className=" h-64 object-cover"
              />
              <h2 >{category.name}</h2>
            </SwiperSlide>
          )}
        </Swiper>
       
   </>
  );
}
