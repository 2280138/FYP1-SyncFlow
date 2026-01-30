import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth";
import {
  LayoutDashboard,
  Kanban,
  Plus,
  Users,
  Shield,
  UserCog,
  Lock,
  LogOut,
  FolderKanban,
} from "lucide-react";

const LeftSidebar = () => {
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <aside className="w-72 bg-gradient-to-b from-gray-900 to-gray-800 text-white flex flex-col">
      {/* Logo */}
      <div className="p-6 border-b border-gray-700/50">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-r from-indigo-500 to-purple-500 flex items-center justify-center shadow-lg shadow-indigo-500/30">
            <Kanban className="w-5 h-5 text-white" />
          </div>
          <div>
            <h1 className="text-xl font-bold">SyncFlow</h1>
            <p className="text-xs text-gray-400">Project Management</p>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <nav className="flex-1 p-4 overflow-y-auto">
        {/* Dashboard */}
        <NavLink
          to="/dashboard"
          end
          className={({ isActive }) =>
            `flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all mb-1 ${isActive
              ? "bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-lg shadow-indigo-500/30"
              : "text-gray-400 hover:text-white hover:bg-gray-700/50"
            }`
          }
        >
          <LayoutDashboard className="w-5 h-5" />
          <span className="font-medium">Dashboard</span>
        </NavLink>

        {/* Kanban Section */}
        <div className="mt-6">
          <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3 px-3">
            Boards
          </p>

          <NavLink
            to="/dashboard/boards"
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all mb-1 ${isActive
                ? "bg-gray-700/50 text-white"
                : "text-gray-400 hover:text-white hover:bg-gray-700/50"
              }`
            }
          >
            <FolderKanban className="w-5 h-5" />
            <span className="font-medium">All Tasks Board</span>
          </NavLink>

          <button
            onClick={() => navigate("/dashboard/boards/FYP")}
            className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-gray-400 hover:text-white hover:bg-gray-700/50 transition-all text-sm"
          >
            <div className="w-2 h-2 rounded-full bg-indigo-400"></div>
            Final Year Project
          </button>
        </div>

        {/* Team */}
        <div className="mt-6">
          <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3 px-3">
            Team
          </p>
          <NavLink
            to="/dashboard/team"
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all ${isActive
                ? "bg-gray-700/50 text-white"
                : "text-gray-400 hover:text-white hover:bg-gray-700/50"
              }`
            }
          >
            <Users className="w-5 h-5" />
            <span className="font-medium">Team Directory</span>
          </NavLink>
        </div>

        {/* ADMIN SECTION (ROLE BASED) */}
        {user?.role === "admin" && (
          <div className="mt-6">
            <p className="text-xs font-semibold text-red-400 uppercase tracking-wider mb-3 px-3">
              Admin
            </p>
            <NavLink
              to="/dashboard/admin"
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all mb-1 ${isActive
                  ? "bg-red-500/20 text-red-300"
                  : "text-red-400 hover:text-red-300 hover:bg-red-500/10"
                }`
              }
            >
              <Shield className="w-5 h-5" />
              <span className="font-medium">Admin Panel</span>
            </NavLink>
          </div>
        )}

        {/* Settings */}
        <div className="mt-6">
          <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3 px-3">
            Account
          </p>
          <NavLink
            to="/dashboard/update-profile"
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all mb-1 ${isActive
                ? "bg-gray-700/50 text-white"
                : "text-gray-400 hover:text-white hover:bg-gray-700/50"
              }`
            }
          >
            <UserCog className="w-5 h-5" />
            <span className="font-medium">Update Profile</span>
          </NavLink>
          <NavLink
            to="/dashboard/change-password"
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all ${isActive
                ? "bg-gray-700/50 text-white"
                : "text-gray-400 hover:text-white hover:bg-gray-700/50"
              }`
            }
          >
            <Lock className="w-5 h-5" />
            <span className="font-medium">Change Password</span>
          </NavLink>
        </div>
      </nav>

      {/* User Info & Logout */}
      <div className="p-4 border-t border-gray-700/50">
        <div className="flex items-center gap-3 px-3 py-3 mb-3 rounded-xl bg-gray-700/30">
          <div className="w-10 h-10 rounded-full bg-gradient-to-r from-indigo-400 to-purple-400 flex items-center justify-center text-white font-semibold">
            {user?.email?.charAt(0).toUpperCase() || "U"}
          </div>
          <div className="flex-1 min-w-0">
            <p className="font-medium text-sm truncate">
              {user?.email || "User"}
            </p>
            <p className="text-xs text-gray-400 capitalize">{user?.role}</p>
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

export default LeftSidebar;
