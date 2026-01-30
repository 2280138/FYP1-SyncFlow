import { NavLink, useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  Users,
  Shield,
  Settings,
  LogOut,
  ChevronLeft,
  UserCog,
  Lock,
} from "lucide-react";
import { useAuth } from "../../hooks/useAuth";

const navItems = [
  {
    label: "Dashboard",
    path: "/dashboard/admin",
    icon: LayoutDashboard,
    end: true,
  },
  {
    label: "User Management",
    path: "/dashboard/admin/users",
    icon: Users,
  },
  {
    label: "Role & Access",
    path: "/dashboard/admin/roles",
    icon: Shield,
  },
  {
    label: "Settings",
    path: "/dashboard/admin/settings",
    icon: Settings,
  },
];

const profileItems = [
  {
    label: "Update Profile",
    path: "/dashboard/update-profile",
    icon: UserCog,
  },
  {
    label: "Change Password",
    path: "/dashboard/change-password",
    icon: Lock,
  },
];

const AdminSidebar = () => {
  const navigate = useNavigate();
  const { logout, user } = useAuth();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <aside className="w-72 bg-gradient-to-b from-gray-900 to-gray-800 text-white flex flex-col">
      {/* Header */}
      <div className="p-6 border-b border-gray-700/50">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-r from-indigo-500 to-purple-500 flex items-center justify-center shadow-lg shadow-indigo-500/30">
            <Shield className="w-5 h-5 text-white" />
          </div>
          <div>
            <h2 className="text-lg font-bold">Admin Panel</h2>
            <p className="text-xs text-gray-400">System Management</p>
          </div>
        </div>
      </div>

      {/* Back to Dashboard */}
      <div className="px-4 py-3">
        <NavLink
          to="/dashboard"
          className="flex items-center gap-2 px-3 py-2 rounded-lg text-gray-400 hover:text-white hover:bg-gray-700/50 transition-all text-sm"
        >
          <ChevronLeft className="w-4 h-4" />
          Back to Main
        </NavLink>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-4 pb-4">
        <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3 px-3">
          Administration
        </p>
        <ul className="space-y-1">
          {navItems.map((item) => (
            <li key={item.path}>
              <NavLink
                to={item.path}
                end={item.end}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all ${isActive
                    ? "bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-lg shadow-indigo-500/30"
                    : "text-gray-400 hover:text-white hover:bg-gray-700/50"
                  }`
                }
              >
                <item.icon className="w-5 h-5" />
                <span className="font-medium">{item.label}</span>
              </NavLink>
            </li>
          ))}
        </ul>

        <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mt-6 mb-3 px-3">
          Account
        </p>
        <ul className="space-y-1">
          {profileItems.map((item) => (
            <li key={item.path}>
              <NavLink
                to={item.path}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all ${isActive
                    ? "bg-gray-700/50 text-white"
                    : "text-gray-400 hover:text-white hover:bg-gray-700/50"
                  }`
                }
              >
                <item.icon className="w-5 h-5" />
                <span className="font-medium">{item.label}</span>
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>

      {/* User Info & Logout */}
      <div className="p-4 border-t border-gray-700/50">
        <div className="flex items-center gap-3 px-3 py-3 mb-3 rounded-xl bg-gray-700/30">
          <div className="w-10 h-10 rounded-full bg-gradient-to-r from-indigo-400 to-purple-400 flex items-center justify-center text-white font-semibold">
            {user?.email?.charAt(0).toUpperCase() || "A"}
          </div>
          <div className="flex-1 min-w-0">
            <p className="font-medium text-sm truncate">
              {user?.email || "Admin User"}
            </p>
            <p className="text-xs text-gray-400">Administrator</p>
          </div>
        </div>

        <button
          onClick={handleLogout}
          className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-red-500/10 text-red-400 hover:bg-red-500/20 hover:text-red-300 transition-all font-medium"
        >
          <LogOut className="w-4 h-4" />
          Logout
        </button>
      </div>
    </aside>
  );
};

export default AdminSidebar;
