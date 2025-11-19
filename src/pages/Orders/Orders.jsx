import React, { useContext, useEffect, useState } from "react";
import { TokenContext } from "../../context/Token.context";
import { jwtDecode } from "jwt-decode";
import axios from "axios";
import Loading from "../../components/Loading/Loading";
import { Link } from "react-router-dom";

export default function Orders() {
  const { token } = useContext(TokenContext);
  const [orders, setOrders] = useState(null);

  async function getAllOrders(userId) {
    try {
      const { data } = await axios.get(
        `https://ecommerce.routemisr.com/api/v1/orders/user/${userId}`
      );
      setOrders(data);
      console.log("Orders data:", data);
    } catch (error) {
      console.error("Error fetching orders:", error);
    }
  }

  useEffect(() => {
    if (!token) return;
    try {
      const { id } = jwtDecode(token);
      getAllOrders(id);
    } catch (err) {
      console.error("Invalid token:", err);
    }
  }, [token]);

  if (!orders) return <Loading />;
  if (orders.length === 0)
    return <p className="text-center mt-10">No orders found yet.</p>;

  return (
    <>
      {orders.map((order) => (
        <div key={order._id} className="border-2 border-gray-500/30 p-5 my-10">
          <div className="flex justify-between items-center">
            <div>
              <h3>Order ID</h3>
              <h3>#{order._id}</h3>
            </div>
            <div className="space-x-2">
              <button className="btn bg-blue-700">
                {order.isDelivered ? "DELIVERED" : "NOT DELIVERED"}
              </button>
              <button
                className={`btn ${
                  order.isPaid ? "bg-green-500" : "bg-red-700"
                }`}
              >
                {order.isPaid ? "PAID" : "NOT PAID"}
              </button>
            </div>
          </div>

          {/* Products */}
          <div className="grid grid-cols-6 my-4 gap-4">
            {order.cartItems.map((item) => (
              <div
                key={item._id || item.product._id}
                className="border-2 border-gray-500/30"
              >
                <img
                  className="w-full"
                  src={item.product.imageCover}
                  alt={item.product.title}
                />
                <div className="space-y-3 p-4">
                  <div>
                    <Link to={`/product/${item.product._id}`}>
                      <h2 className="text-xl font-semibold line-clamp-1">
                        {item.product.title}
                      </h2>
                    </Link>
                    <h3 className="text-mainColor font-semibold">
                      {item.product.category.name}
                    </h3>
                  </div>
                  <div className="flex justify-between">
                    <h3>{item.price} EGP</h3>
                    <h3>Count: {item.count}</h3>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <h2 className="text-lg font-semibold">
            Total Cart Price: {order.totalOrderPrice} EGP
          </h2>
        </div>
      ))}
    </>
  );
}
