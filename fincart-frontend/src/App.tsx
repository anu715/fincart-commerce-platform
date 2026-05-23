import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Cart from "./pages/Cart";
import AdminDashboard from "./pages/AdminDashboard";
import Register from "./pages/Register";
import { Toaster } from "react-hot-toast";

function App() {

  const token = localStorage.getItem("token");
  const role = localStorage.getItem("role");

  return (
      <BrowserRouter>

        <Toaster position="top-right" />

        <Routes>

          <Route
              path="/login"
              element={!token ? <Login /> : <Navigate to={role === "ADMIN" ? "/admin" : "/dashboard"} />}
          />

          <Route
              path="/register"
              element={<Register />}
          />

          <Route
              path="/dashboard"
              element={token ? <Dashboard /> : <Navigate to="/login" />}
          />

          <Route
              path="/cart"
              element={token ? <Cart /> : <Navigate to="/login" />}
          />

          <Route
              path="/admin"
              element={token && role === "ADMIN" ? <AdminDashboard /> : <Navigate to="/login" />}
          />

          <Route
              path="*"
              element={<Navigate to={token ? role === "ADMIN" ? "/admin" : "/dashboard" : "/login"} />}
          />

        </Routes>
      </BrowserRouter>
  );
}

export default App;
