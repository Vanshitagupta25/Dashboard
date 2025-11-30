import React from "react";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";

export default function Layout({ children }) {
  return (
    <div className="flex">
      <Sidebar />


      <div className="ml-64 w-full min-h-screen bg-gray-100 p-6">
        {children}
      </div>
    </div>
  );
}
