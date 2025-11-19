import React, { useContext, useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import Loading from "../../../components/Loading/Loading";
import { CartContext } from "../../../context/Cart.context";
import axios from "axios";
import "swiper/css";
import { Swiper, SwiperSlide } from "swiper/react";
import Card from "../../../components/card/card";
import ReactImageGallery from "react-image-gallery";
import "react-image-gallery/styles/css/image-gallery.css";
import useOnline from "../../../hooks/useOnline";

export default function ProductDetails() {
  const { id } = useParams();
  const { addToCart } = useContext(CartContext);
  const [productDetails, setProductDetails] = useState(null);
  const [relatedProducts, setRelatedProducts] = useState([]);
   const{online}=useOnline()
  async function getProductDetails() {
    try {
      const { data } = await axios.get(
        `https://ecommerce.routemisr.com/api/v1/products/${id}`
      );
      setProductDetails(data.data);
    } catch (error) {
      console.log(error);
    }
  }

  async function getRelatedDetails() {
    try {
      const { data } = await axios.get(
        `https://ecommerce.routemisr.com/api/v1/products?category[in]=${productDetails?.category?._id}`
      );
     setRelatedProducts(data.data || []);
    } catch (error) {
      console.log(error);
    }
  }

  useEffect(() => {
    getProductDetails();
  }, [id]);

  useEffect(() => {
    if (productDetails) {
      getRelatedDetails();
    }
  }, [productDetails]);

  if (!productDetails) return <Loading />;

  return (
    <>
      <div className="grid grid-cols-12 gap-6 py-10">

        <div className="col-span-4">
          <ReactImageGallery
            items={
              productDetails?.images?.map((image) => ({
                original: image,
                thumbnail: image,
              })) || []
            }
          />
        </div>

        <div className="col-span-8 py-5 space-y-5">
          <div>
            <h2 className="text-xl">{productDetails.title}</h2>
            <h3 className="text-xl font-semibold text-mainColor">
              {productDetails.category.name}
            </h3>
          </div>

          <p>{productDetails.description}</p>

          <div className="flex items-center justify-between">
            <h4>{productDetails.price} EGP</h4>
            <h4>
              {productDetails.ratingsAverage}
              <i className="fa-solid fa-star text-yellow-500 ml-1"></i>
            </h4>
          </div>
            {online ?
          <button
            onClick={() => addToCart(productDetails._id)}
            className="btn"
          >
            Add to Cart
          </button>: <h2>you are offline login to add cart</h2> }
        </div>

      </div>

      <div className="mt-10">
        <h2 className="text-xl font-semibold mb-4">Related products</h2>

        <Swiper slidesPerView={6} spaceBetween={10} loop={false}>
          {relatedProducts.map((product) => (
            <SwiperSlide key={product._id}>
              <Card
                id={product._id}
                title={product.title}
                description={product.description}
                imageCover={product.imageCover}
                price={product.price}
                category={product.category}
                ratingsAverage={product.ratingsAverage}
              />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </>
  );
}
