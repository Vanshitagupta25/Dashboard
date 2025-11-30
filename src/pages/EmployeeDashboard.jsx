import "ag-grid-community/styles/ag-theme-quartz.css";
import Sidebar from "../components/Sidebar";

import { ModuleRegistry } from 'ag-grid-community';
import { AllCommunityModule } from 'ag-grid-community';
import { ClientSideRowModelModule } from "ag-grid-community";

import React, { useState,useEffect , useRef } from 'react';

import { AgGridReact } from "ag-grid-react";
import { IoSearch } from "react-icons/io5";

ModuleRegistry.registerModules([
  AllCommunityModule,
  ClientSideRowModelModule
]);

const EmployeeDashboard = () => {
  const [rowData, setRowData] = useState([]);
  const [search, setSearch] = useState("");
  const gridApiRef = useRef(null);

  const defaultColDef = {
  sortable: true,
  filter: true,
  resizable: true,
  };

  const columnDefs = [
    { headerName: "ID", field: "id", width: 80 },
    { headerName: "First Name", field: "firstName" },
    { headerName: "Last Name", field: "lastName", sortable: true, filter: true },
    { headerName: "Email", field: "email", sortable: true, filter: true },
    { headerName: "Department", field: "department", sortable: true },
    { headerName: "Position", field: "position", sortable: true },
    {
       headerName: "Salary",
        field: "salary",
        valueFormatter: (params) => params.value != null ? 
          `$${params.value.toLocaleString()}` : "",
      },
      {
        headerName: "Hire Date",
        field: "hireDate",
        valueFormatter: (params) =>
          params.value?new Date(params.value).toLocaleDateString() : "",

      },
    { headerName: "Age", field: "age" },
    { headerName: "Location", field: "location" },
    { headerName: "Rating", field: "performanceRating" },
    { headerName: "Projects", field: "projectsCompleted" },
    { headerName: "Active",
       field: "isActive",
       cellRenderer: (params) => (
         <span
          className={`px-2 py-1 rounded-full text-white text-sm ${
            params.value ? "bg-green-500" : "bg-red-500"
          }`}
        >
          {params.value ? "Active" : "Inactive"}
        </span>
       ),
    },
    { headerName: "Manager", field: "manager" },
  ];

  useEffect(() => {
    fetch("/data.json")
      .then((res) => res.json())
      .then((data) => setRowData(data.employees))
  }, []);

  const onSearchChange = (e) => {
    const value = e.target.value;
    setSearch(value);
    if(gridApiRef.current){
      gridApiRef.current.setQuickFilter(value);
    }
  };
  const onGridReady = (params) => {
    gridApiRef.current = params.api;
  };

   const onShowEmployees = () => {
    setSearch("");
    if (gridApiRef.current) {
      gridApiRef.current.setQuickFilter("");
    }
  };

  return (
  <div className="p-6 ml-64">
    <Sidebar onShowEmployees={onShowEmployees} />
    <h1 className="text-3xl font-bold mb-4">Employee Dashboard</h1>

   <div className="w-96 mb-4">
      <div className="relative">
        <IoSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 text-xl" />
         <input
           type="text"s
           placeholder="Search employees..."
           value={search}
             onChange={onSearchChange}
             className="w-full py-3 pl-12 pr-4 rounded-2xl bg-[#F7F7F7] border border-gray-200 text-gray-700 placeholder-gray-400 focus:outline-none"/>
        </div>
    </div>
    {rowData.length === 0 ? (
      <p className="text-gray-500">No employee found.</p>
    ) : (
      <div className="ag-theme-quartz"
      style={{ height: 600, width: "100%" }}>

      <AgGridReact
        rowData={rowData}
        columnDefs={columnDefs}
        defaultColDef={defaultColDef}
        pagination={true}
        paginationPageSize={20}
        onGridReady={onGridReady}
      />
    </div>
  )}
  </div>
  );
}
export default EmployeeDashboard;
