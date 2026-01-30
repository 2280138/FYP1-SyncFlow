import { Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import { useAuth } from "./hooks/useAuth";
import ProtectedRoute from "./components/layouts/ProtectedRoute";
import DashboardLayout from "./components/layouts/DashboardLayout";

/* AUTH */
import Splash from "./pages/auth/Splash";
import Landing from "./pages/auth/Landing";
import Login from "./pages/auth/Login";
import Register from "./pages/auth/Register";
import VerifyOtp from "./pages/auth/VerifyOtp";
import ForgotPassword from "./pages/auth/ForgotPassword";
import ResetPassword from "./pages/auth/ResetPassword";
import ChangePassword from "./pages/auth/ChangePassword";
import UpdateProfile from "./pages/auth/UpdateProfile";

/* DASHBOARD */
import Dashboard from "./pages/dashboard/Dashboard";

/* ADMIN */
import AdminDashboard from "./pages/admin/AdminDashboard";
import AdminLayout from "./components/layouts/AdminLayout";
import AdminRoute from "./components/layouts/AdminRoute";
import UserManagement from "./pages/admin/UserManagement";

/* KANBAN + TEAM */
import KanbanBoard from "./components/board/KanbanBoard";
import TeamDirectory from "./components/team/TeamDirectory";

/* Role-based Dashboard Redirect */
const DashboardRedirect = () => {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
      </div>
    );
  }

  // Admin goes to admin dashboard
  if (user?.role === "admin") {
    return <Navigate to="/dashboard/admin" replace />;
  }

  // Normal users see regular dashboard
  return <Dashboard />;
};

function App() {
  return (
    <AuthProvider>
      <Routes>

        {/* AUTH */}
        <Route path="/" element={<Splash />} />
        <Route path="/landing" element={<Landing />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/verify-otp" element={<VerifyOtp />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/reset-password" element={<ResetPassword />} />

        {/* PROTECTED DASHBOARD */}
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <DashboardLayout />
            </ProtectedRoute>
          }
        >
          {/* Smart Dashboard - redirects admin to admin dashboard */}
          <Route index element={<DashboardRedirect />} />

          {/* Project Board / Kanban */}
          <Route path="boards" element={<KanbanBoard />} />
          <Route path="boards/:projectKey" element={<KanbanBoard />} />

          {/* Team */}
          <Route path="team" element={<TeamDirectory />} />

          {/* Profile Management */}
          <Route path="update-profile" element={<UpdateProfile />} />
          <Route path="change-password" element={<ChangePassword />} />

          {/* ================= ADMIN ROUTES ================= */}
          <Route
            path="admin"
            element={
              <AdminRoute>
                <AdminLayout />
              </AdminRoute>
            }
          >
            <Route index element={<AdminDashboard />} />
            <Route path="users" element={<UserManagement />} />
          </Route>
        </Route>

      </Routes>
    </AuthProvider>
  );
}

export default App;
