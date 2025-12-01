import React, { useMemo } from "react";
import { AgGridReact } from "ag-grid-react";

import "ag-grid-community/styles/ag-grid.css";
import "ag-grid-community/styles/ag-theme-quartz.css";

const EmployeeTable = ({ rowData }) => {
  const columnDefs = useMemo(
    () => [
      { field: "id", width: 80 },
      { field: "firstName" },
      { field: "lastName" },
      { field: "email", flex: 1 },
      { field: "department" },
      { field: "position", flex: 1 },
      { field: "salary", valueFormatter: p => `$${p.value}` },
      { field: "hireDate" },
      { field: "location" },
      { field: "performanceRating" },
      { field: "isActive", cellRenderer: p => (p.value ? "Yes" : "No") },
      { field: "skills", valueGetter: p => p.data.skills.join(", ") },
    ],
    []
  );

  return (
    <div className="ag-theme-quartz h-[60vh] min-h-[420px] max-h-[720px] w-full rounded-2xl">
      <AgGridReact
        rowData={rowData}
        columnDefs={columnDefs}
        pagination={true}
      />
    </div>
  );
};

export default EmployeeTable;
