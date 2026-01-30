import { Edit2, Trash2, UserX, CheckCircle, XCircle } from "lucide-react";
import RoleBadge from "./RoleBadge";

const UserTable = ({ users, onEdit, onDeactivate, onDelete }) => {
  if (users.length === 0) {
    return (
      <div className="bg-white dark:bg-gray-800 rounded-2xl p-8 border border-gray-100 dark:border-gray-700 text-center">
        <p className="text-gray-500 dark:text-gray-400">No users found</p>
      </div>
    );
  }

  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700 overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="bg-gray-50 dark:bg-gray-700/50 border-b border-gray-100 dark:border-gray-700">
              <th className="text-left px-6 py-4 text-sm font-semibold text-gray-600 dark:text-gray-300">
                User
              </th>
              <th className="text-left px-6 py-4 text-sm font-semibold text-gray-600 dark:text-gray-300">
                Email
              </th>
              <th className="text-left px-6 py-4 text-sm font-semibold text-gray-600 dark:text-gray-300">
                Role
              </th>
              <th className="text-left px-6 py-4 text-sm font-semibold text-gray-600 dark:text-gray-300">
                Status
              </th>
              <th className="text-right px-6 py-4 text-sm font-semibold text-gray-600 dark:text-gray-300">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100 dark:divide-gray-700">
            {users.map((user) => (
              <tr
                key={user._id}
                className="hover:bg-gray-50 dark:hover:bg-gray-700/30 transition-colors"
              >
                {/* User Info */}
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-r from-indigo-400 to-purple-400 flex items-center justify-center text-white font-semibold shadow-lg shadow-indigo-500/20">
                      {user.name?.charAt(0).toUpperCase()}
                    </div>
                    <span className="font-medium text-gray-800 dark:text-white">
                      {user.name}
                    </span>
                  </div>
                </td>

                {/* Email */}
                <td className="px-6 py-4">
                  <span className="text-gray-600 dark:text-gray-300">
                    {user.email}
                  </span>
                </td>

                {/* Role */}
                <td className="px-6 py-4">
                  <RoleBadge role={user.role} />
                </td>

                {/* Status */}
                <td className="px-6 py-4">
                  {user.isActive !== false ? (
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-green-100 text-green-700 dark:bg-green-900/50 dark:text-green-300 text-sm font-medium">
                      <CheckCircle className="w-3.5 h-3.5" />
                      Active
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-red-100 text-red-700 dark:bg-red-900/50 dark:text-red-300 text-sm font-medium">
                      <XCircle className="w-3.5 h-3.5" />
                      Inactive
                    </span>
                  )}
                </td>

                {/* Actions */}
                <td className="px-6 py-4">
                  <div className="flex items-center justify-end gap-2">
                    <button
                      onClick={() => onEdit?.(user)}
                      className="p-2 rounded-lg text-gray-500 hover:text-indigo-600 hover:bg-indigo-50 dark:hover:bg-indigo-900/30 transition-all"
                      title="Edit User"
                    >
                      <Edit2 className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => onDeactivate?.(user._id)}
                      className="p-2 rounded-lg text-gray-500 hover:text-amber-600 hover:bg-amber-50 dark:hover:bg-amber-900/30 transition-all"
                      title="Deactivate User"
                    >
                      <UserX className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => onDelete?.(user._id)}
                      className="p-2 rounded-lg text-gray-500 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-900/30 transition-all"
                      title="Delete User"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default UserTable;
