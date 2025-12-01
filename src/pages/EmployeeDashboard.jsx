import { ModuleRegistry } from "ag-grid-community";
import { AllCommunityModule } from "ag-grid-community";
import { ClientSideRowModelModule } from "ag-grid-community";
import { useEffect, useMemo, useRef, useState } from "react";
import "ag-grid-community/styles/ag-grid.css";
import "ag-grid-community/styles/ag-theme-quartz.css";

import { AgGridReact } from "ag-grid-react";
import { FiFilter, FiSearch } from "react-icons/fi";
import Button from "../components/ui/Button.jsx";
import Input from "../components/ui/Input.jsx";
import Layout from "../layout/layout.jsx";
import { fetchEmployees } from "../api/fetchEmployee.js";

ModuleRegistry.registerModules([AllCommunityModule, ClientSideRowModelModule]);

const filterOptions = [
  { id: "all", label: "Total", statKey: "total" },
  { id: "active", label: "Active", statKey: "active" },
  { id: "inactive", label: "Inactive", statKey: "inactive" },
];

const defaultColDef = {
  sortable: true,
  filter: true,
  resizable: true,
  suppressHeaderMenuButton: true,
  flex: 1,
  minWidth: 140,
};

const columnDefs = [
  { headerName: "ID", field: "id", width: 80 },
  {
    headerName: "Name",
    valueGetter: (params) => `${params.data.firstName} ${params.data.lastName}`,
    sort: "asc",
    minWidth: 180,
  },
  { headerName: "Email", field: "email", minWidth: 220 },
  { headerName: "Department", field: "department" },
  { headerName: "Position", field: "position", minWidth: 200 },
  {
    headerName: "Salary",
    field: "salary",
    valueFormatter: (params) =>
      params.value != null ? `$${params.value.toLocaleString()}` : "",
    maxWidth: 140,
  },
  {
    headerName: "Hire Date",
    field: "hireDate",
    valueFormatter: (params) =>
      params.value ? new Date(params.value).toLocaleDateString() : "",
    maxWidth: 150,
  },
  { headerName: "Location", field: "location" },
  {
    headerName: "Rating",
    field: "performanceRating",
    maxWidth: 120,
  },
  {
    headerName: "Projects",
    field: "projectsCompleted",
    maxWidth: 120,
  },
  {
    headerName: "Skills",
    valueGetter: (params) => params.data.skills?.join(", ") ?? "",
    minWidth: 220,
  },
  {
    headerName: "Status",
    field: "isActive",
    maxWidth: 140,
    cellRenderer: (params) => {
      const active = Boolean(params.value);
      return (
        <span
          className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold ${
            active
              ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-200"
              : "bg-rose-100 text-rose-700 dark:bg-rose-500/10 dark:text-rose-200"
          }`}
        >
          {active ? "Active" : "Inactive"}
        </span>
      );
    },
  },
  { headerName: "Manager", field: "manager", minWidth: 160 },
];

const EmployeeDashboard = () => {
  const [employees, setEmployees] = useState([]);
  const [statusFilter, setStatusFilter] = useState("all");
  const [searchText, setSearchText] = useState("");
  const [loading, setLoading] = useState(true);
  const gridApiRef = useRef(null);

  useEffect(() => {
    let mounted = true;

    fetchEmployees().then((data) => {
      if (mounted) {
        setEmployees(data);
        setLoading(false);
      }
    });

    return () => {
      mounted = false;
    };
  }, []);

  const stats = useMemo(() => {
    const total = employees.length;
    const active = employees.filter((emp) => emp.isActive).length;
    return {
      total,
      active,
      inactive: total - active,
    };
  }, [employees]);

  const filteredEmployees = useMemo(() => {
    const term = searchText.trim().toLowerCase();

    return employees.filter((emp) => {
      // status filter first (fast boolean checks)
      if (statusFilter === "active" && !emp.isActive) return false;
      if (statusFilter === "inactive" && emp.isActive) return false;

      if (!term) return true;

      const name = `${emp.firstName ?? ""} ${emp.lastName ?? ""}`
        .toLowerCase()
        .trim();
      const department = (emp.department ?? "").toLowerCase();
      const location = (emp.location ?? "").toLowerCase();
      const statusLabel = emp.isActive ? "active" : "inactive";

      // additional fields also participate in search
      const email = (emp.email ?? "").toLowerCase();
      const skills = Array.isArray(emp.skills)
        ? emp.skills.join(", ").toLowerCase()
        : "";

      return (
        name.includes(term) ||
        department.includes(term) ||
        location.includes(term) ||
        statusLabel.includes(term) ||
        email.includes(term) ||
        skills.includes(term)
      );
    });
  }, [employees, statusFilter, searchText]);

  const handleSearchChange = (event) => {
    const value = event.target.value;
    setSearchText(value);
  };

  const handleGridReady = (params) => {
    gridApiRef.current = params.api;
  };

  return (
    <Layout>
      <section className="space-y-6">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-sm uppercase tracking-widest text-slate-400">
              Workforce
            </p>
            <h2 className="mt-1 text-3xl font-semibold text-slate-900 dark:text-white">
              Employee dashboard
            </h2>
            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
              Filter, search, and sort your people data with live metrics.
            </p>
          </div>
          <Button
            variant="secondary"
            size="sm"
            className="gap-2 shadow-sm hover:shadow-md"
            onClick={() => {
              setStatusFilter("all");
              setSearchText("");
            }}
          >
            <FiFilter className="text-base" />
            Reset view
          </Button>
        </div>

        <div className="grid gap-4 sm:grid-cols-3">
          <div className="rounded-3xl border border-slate-200/80 p-5 text-sm transition-colors hover:border-blue-200 dark:border-slate-800 dark:hover:border-slate-600">
            <p className="text-xs uppercase tracking-[0.3em] text-slate-400">
              Total
            </p>
            <p className="mt-2 text-3xl font-semibold text-slate-900 dark:text-white">
              {stats.total}
            </p>
            <p className="text-sm text-slate-500">Employees in dataset</p>
          </div>
          <div className="rounded-3xl border border-slate-200/80 p-5 text-sm transition-colors hover:border-blue-200 dark:border-slate-800 dark:hover:border-slate-600">
            <p className="text-xs uppercase tracking-[0.3em] text-slate-400">
              Active
            </p>
            <p className="mt-2 text-3xl font-semibold text-emerald-600 dark:text-emerald-300">
              {stats.active}
            </p>
            <p className="text-sm text-slate-500">Currently active</p>
          </div>
          <div className="rounded-3xl border border-slate-200/80 p-5 text-sm transition-colors hover:border-blue-200 dark:border-slate-800 dark:hover:border-slate-600">
            <p className="text-xs uppercase tracking-[0.3em] text-slate-400">
              Inactive
            </p>
            <p className="mt-2 text-3xl font-semibold text-rose-600 dark:text-rose-300">
              {stats.inactive}
            </p>
            <p className="text-sm text-slate-500">On leave or inactive</p>
          </div>
        </div>

        <div className="glass-panel rounded-3xl p-5">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex flex-wrap gap-2">
              {filterOptions.map((option) => (
                <Button
                  key={option.id}
                  variant={statusFilter === option.id ? "primary" : "secondary"}
                  size="sm"
                  onClick={() => setStatusFilter(option.id)}
                >
                  {option.label} • {stats[option.statKey]}
                </Button>
              ))}
            </div>
            <div className="w-full max-w-md">
              <div className="relative">
                <FiSearch className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                <Input
                  type="search"
                  value={searchText}
                  onChange={handleSearchChange}
                  placeholder="Search employees, skills, or locations"
                  aria-label="Search employees"
                  className="pl-12"
                />
                {searchText && (
                  <button
                    type="button"
                    onClick={() => {
                      setSearchText("");
                    }}
                    className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full px-2 py-1 text-xs text-slate-400 hover:bg-slate-100 hover:text-slate-700 dark:hover:bg-slate-800 dark:hover:text-slate-100"
                    aria-label="Clear search"
                  >
                    ×
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>

        <div className="glass-panel rounded-3xl p-4">
          {loading ? (
            <p className="px-4 py-10 text-center text-sm text-slate-500">
              Loading employees...
            </p>
          ) : filteredEmployees.length === 0 ? (
            <p className="px-4 py-10 text-center text-sm text-slate-500">
              No employees match your filters.
            </p>
          ) : (
            <div className="ag-theme-quartz h-[60vh] min-h-[420px] max-h-[720px] w-full rounded-2xl">
              <AgGridReact
                rowData={filteredEmployees}
                columnDefs={columnDefs}
                defaultColDef={defaultColDef}
                pagination
                paginationPageSize={15}
                animateRows
                suppressCellFocus
                rowSelection="single"
                onGridReady={handleGridReady}
              />
            </div>
          )}
        </div>
      </section>
    </Layout>
  );
};

export default EmployeeDashboard;
