import React from "react";
import HomeSlider1 from "../../assets/images/slider-image-1.jpeg";
import HomeSlider2 from "../../assets/images/slider-image-2.jpeg";
import HomeSlider3 from "../../assets/images/slider-image-3.jpeg";
import "swiper/css";
import { Swiper, SwiperSlide } from "swiper/react";

export default function HomeSlider() {
  return (
    <div className="max-w-7xl w-full mx-auto px-4 my-6">
      <div className="grid grid-cols-12 pt-3">

        {/* Main Slider */}
        <div className="col-span-12  md:col-span-8 lg:col-span-8">
          <Swiper
            slidesPerView={1}
            loop={true}
            className="rounded-xl overflow-hidden"
          >
            {[HomeSlider3, HomeSlider1, HomeSlider2].map((img, i) => (
              <SwiperSlide key={i}>
                <div className="w-full h-[350px] lg:h-[430px] rounded-xl overflow-hidden">
                  <img src={img} className="w-full h-full object-cover" />
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>

        {/* Side images */}
        <div className="col-span-12 lg:col-span-4 flex flex-col ">
          <div className="w-full h-[200px] lg:h-[215px] overflow-hidden rounded-xl">
            <img src={HomeSlider1} className="w-full h-full object-cover" />
          </div>

          <div className="w-full h-[200px] lg:h-[215px] overflow-hidden rounded-xl">
            <img src={HomeSlider2} className="w-full h-full object-cover" />
          </div>
        </div>

      </div>
    </div>
  );
}
