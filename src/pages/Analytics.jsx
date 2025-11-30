import React from "react";
import { FiUsers, FiCheckCircle, FiXCircle } from "react-icons/fi";
import Layout from "../layout/layout";

export default function Analytics() {
  return (
    <Layout>
       <div className="p-6">
      <h2 className="text-3xl font-bold mb-6">Analytics Overview</h2>

      {/* 3 Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
        
        <div className="bg-white p-6 shadow rounded-xl flex items-center gap-4">
          <FiUsers className="text-blue-500" size={32} />
          <div>
            <p className="text-gray-500 text-sm">Total Employees</p>
            <p className="text-2xl font-semibold">20</p>
          </div>
        </div>

        <div className="bg-white p-6 shadow rounded-xl flex items-center gap-4">
          <FiCheckCircle className="text-green-500" size={32} />
          <div>
            <p className="text-gray-500 text-sm">Active Employees</p>
            <p className="text-2xl font-semibold">19</p>
          </div>
        </div>

        <div className="bg-white p-6 shadow rounded-xl flex items-center gap-4">
          <FiXCircle className="text-red-500" size={32} />
          <div>
            <p className="text-gray-500 text-sm">Inactive Employees</p>
            <p className="text-2xl font-semibold">1</p>
          </div>
        </div>
      </div>

      {/* Charts Placeholder */}
      <div className="bg-white p-8 shadow rounded-xl h-64 flex items-center justify-center text-gray-500">
        <p>Charts or Graphs can be added here (optional).</p>
      </div>
    </div>
    </Layout>
   
  );
}
