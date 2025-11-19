import React from "react";
import { Outlet } from "react-router-dom";
import Navbar from "../navbar/navbar";
import Footer from "../footer/footer"; // make sure this exists

export default function Layout() {
  return (
    <div className="flex w-full items-center flex-col gap-5 min-h-screen bg-gray-50">
      <Navbar />

    
      <main className=" max-w-7xl mx-auto pt-10">
        <Outlet />
      </main>

      <Footer />
    </div>
  );
}
