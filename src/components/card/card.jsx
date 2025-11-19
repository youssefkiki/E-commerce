import { Eye, Heart, ShoppingCart } from "lucide-react";
import React, { useContext } from "react";
import { CartContext} from "../../context/Cart.context";
import { Link } from "react-router-dom";

export default function Card({ id, title, description, imageCover, price, category, ratingsAverage }) {
  
  const { addToCart } = useContext(CartContext);

  return (
    <div className="bg-white shadow-lg rounded-xl overflow-hidden group hover:shadow-2xl transition">
      
      {/* Image Section */}
      <div className="relative w-full h-60 overflow-hidden rounded-t-xl">
        <img
          src={imageCover}
          alt={title}
          className="w-full h-full object-cover block transition-transform duration-500 group-hover:scale-110"
        />

        {/* Hover Icons */}
        <div className="absolute inset-0 flex items-center justify-center bg-black/30 opacity-0 group-hover:opacity-100 transition duration-300">
          <div className="flex gap-3">
            <Heart className="bg-mainColor text-white p-2 w-9 h-9 rounded-full hover:text-mainColor hover:bg-white transition cursor-pointer" />
            <ShoppingCart
              onClick={() => addToCart(id)}
              className="bg-mainColor text-white p-2 w-9 h-9 rounded-full hover:text-mainColor hover:bg-white transition cursor-pointer"
            />
         <Link to={`/product/${id}`}>  <Eye className="bg-mainColor text-white p-2 w-9 h-9 rounded-full hover:text-mainColor hover:bg-white transition cursor-pointer" />
         </Link> </div>
        </div>
      </div>

      {/* Text Section */}
      <div className="flex flex-col justify-between p-4 space-y-3">
        <div>
          <h2 className="line-clamp-1 text-lg font-semibold">{title}</h2>
          <h3 className="text-sm text-mainColor">{category?.name || "Unknown Category"}</h3>
        </div>

        <p className="line-clamp-2 text-sm text-gray-600">{description}</p>

        <div className="flex justify-between items-center">
          <h3 className="font-semibold">{price} EGP</h3>
          <h3 className="flex items-center gap-1 text-sm">
            <i className="fa-solid fa-star text-yellow-500"></i> {ratingsAverage}
          </h3>
        </div>
      </div>

    </div>
  );
}
