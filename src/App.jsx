import { BrowserRouter, Routes, Route } from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import EmployeeDashboard from "./pages/EmployeeDashboard";
import Analytics from "./pages/Analytics";


export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/employee" element={<EmployeeDashboard/>} />
        <Route path="/analytics" element={<Analytics/>} />
      </Routes>
    </BrowserRouter>
  );
}
