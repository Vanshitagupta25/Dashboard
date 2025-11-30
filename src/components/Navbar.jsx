import React from "react";
import { FaBars, FaUserCircle } from "react-icons/fa";

const Navbar = () => {
  return (
    <nav className="w-full bg-blue-600 text-white px-6 py-3 flex justify-between items-center shadow">
      <div className="flex items-center gap-4">
        <FaBars className="text-2xl cursor-pointer" />
        <h1 className="text-xl font-semibold">FactWise Dashboard</h1>
      </div>

      <FaUserCircle className="text-3xl cursor-pointer" />
    </nav>
  );
};

export default Navbar;
