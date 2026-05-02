import { BrowserRouter, Routes, Route } from "react-router-dom";
import './App.css'
import LoginPage  from './pages/Auth/LoginPage'
import RegisterPage from "./pages/Auth/RegisterPage";
import EmployeeDashboard from "./pages/Admin/Employeedashboard";
import AdminDashboard from "./pages/Admin/AdminDashboard";
import AdminRoute from "./routes/AdminRoute";
import AdminLayout from "./layout/AdminLayout";

function App() {
  

  return (
    <BrowserRouter>
    <Routes>
        <Route path="/" element={<LoginPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route
          path="/admin/dashboard"
          element={
            <AdminRoute>
              <AdminLayout>

              <AdminDashboard />
              </AdminLayout>
            </AdminRoute>
          }
        />
    </Routes>
    </BrowserRouter>
  )
}

export default App
