import { Toaster } from "react-hot-toast"
import { Routes, Route, Navigate } from "react-router-dom";
import LoginPage from "./pages/LoginPage";
import  Layout  from "./pages/Layout"
import Dashboard from "./pages/Dashboard";
import Employees from "./pages/Employees";
import Attendance from "./pages/Attendance";
import Leave from "./pages/Leave";
import Payslips from  "./pages/Payslips";
import PrintPayslip from './pages/PrintPayslip'
import Settings from  "./pages/Settings";
const App = () => {
  const hasToken = !!localStorage.getItem("token");
  return (
    <>
    <Toaster/>
      <Routes>
       <Route path="/login" element={<LoginPage />} />

        {/* 2. Root (/) Route Logic */}
        <Route 
          path="/" 
          element={hasToken ? <Navigate to="/dashboard" replace /> : <Navigate to="/login" replace />} 
      
/>      <Route element={<Layout/>}>
        <Route path = "/dashboard" element={<Dashboard/>}/>
        <Route path = "/employees" element={<Employees/>}/>
        <Route path = "/attendance" element={<Attendance/>}/>
        <Route path = "/leave" element={<Leave/>}/>
        <Route path = "/payslips" element={<Payslips/>}/>
        <Route path = "/settings" element={<Settings/>}/>
         </Route>
            <Route path="/print/payslips/:id" element={<PrintPayslip />} />
      </Routes>
   
    </>
  )
}

export default App
