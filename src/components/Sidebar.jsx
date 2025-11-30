import React from "react";
import { FiGrid, FiUsers, FiBarChart2 } from "react-icons/fi";
import { useNavigate } from "react-router-dom";

export default function Sidebar() {
  const navigate = useNavigate();

  return (
    <div className="w-64 bg-white shadow-md h-screen p-6 fixed left-0 top-0">
      <h1 className="text-2xl font-bold text-blue-600 mb-10">FactWise</h1>

      <ul className="space-y-6">
        <li
          className="flex items-center gap-3 text-gray-700 hover:text-blue-600 cursor-pointer"
          onClick={() => navigate("/")}
        >
          <FiGrid size={20} />
          <span>Dashboard</span>
        </li>

        <li
          className="flex items-center gap-3 text-gray-700 hover:text-blue-600 cursor-pointer"
          onClick={() => navigate("/employee")}
        >
          <FiUsers size={20} />
          <span>Employee Data</span>
        </li>

        <li
          className="flex items-center gap-3 text-gray-700 hover:text-blue-600 cursor-pointer"
          onClick={() => navigate("/analytics")}
        >
          <FiBarChart2 size={20} />
          <span>Analytics</span>
        </li>
      </ul>
    </div>
  );
}
