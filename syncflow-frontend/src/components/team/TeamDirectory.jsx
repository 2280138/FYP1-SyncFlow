import { useEffect, useState } from "react";
import { getAllUsers } from "../../services/user.service";
import { Search, Filter, Mail } from "lucide-react";

const TeamDirectory = () => {
  const [members, setMembers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [roleFilter, setRoleFilter] = useState("all");

  useEffect(() => {
    fetchMembers();
  }, []);

  const fetchMembers = () => {
    setLoading(true);
    getAllUsers()
      .then((data) => {
        console.log("Team Directory - API Response:", data); // Debugging log
        // Handle if data is wrapped in an object (e.g. { users: [...] } or { data: [...] })
        const membersList = Array.isArray(data) ? data : (data.users || data.data || []);
        console.log("Team Directory - Processed Members:", membersList); // Debugging log
        setMembers(membersList);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Team Directory - Error fetching members:", err);
        setLoading(false);
      });
  };

  const getWorkloadColor = (count) => {
    if (count === 0) return "text-green-400 border-green-400/30 bg-green-400/10";
    if (count < 3) return "text-blue-400 border-blue-400/30 bg-blue-400/10";
    if (count < 5) return "text-yellow-400 border-yellow-400/30 bg-yellow-400/10";
    return "text-red-400 border-red-400/30 bg-red-400/10";
  };

  // Ensure members is an array before filtering
  const safeMembers = Array.isArray(members) ? members : [];

  const filteredMembers = safeMembers.filter((member) => {
    const matchesSearch =
      (member.name || "").toLowerCase().includes(searchTerm.toLowerCase()) ||
      (member.role || "").toLowerCase().includes(searchTerm.toLowerCase());
    const matchesRole = roleFilter === "all" || member.role === roleFilter;

    return matchesSearch && matchesRole;
  });

  return (
    <div className="p-6 h-full overflow-y-auto">
      {/* HEADER */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">
            Team Directory
          </h1>
          <p className="text-gray-400 mt-1">
            Manage your team and monitor workload distribution.
          </p>
        </div>

        {/* FILTERS */}
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative group">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500 group-focus-within:text-indigo-400 transition-colors" />
            <input
              type="text"
              placeholder="Search members..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 pr-4 py-2 bg-gray-800/50 border border-gray-700 rounded-lg focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 outline-none w-full sm:w-64 transition-all"
            />
          </div>

          <div className="relative">
            <Filter className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
            <select
              value={roleFilter}
              onChange={(e) => setRoleFilter(e.target.value)}
              className="pl-10 pr-8 py-2 bg-gray-800/50 border border-gray-700 rounded-lg focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 outline-none appearance-none cursor-pointer w-full sm:w-48 transition-all text-sm"
            >
              <option value="all">All Roles</option>
              <option value="developer">Developer</option>
              <option value="tester">Tester</option>
              <option value="projectmanager">Project Manager</option>
            </select>
          </div>
        </div>
      </div>

      {/* LOADING STATE */}
      {loading && (
        <div className="flex justify-center items-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-500"></div>
        </div>
      )}

      {/* GRID */}
      {!loading && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredMembers.map((member) => (
            <div
              key={member._id}
              className="group bg-gray-800/30 backdrop-blur-sm border border-gray-700/50 hover:border-indigo-500/30 rounded-xl p-6 transition-all duration-300 hover:shadow-lg hover:shadow-indigo-500/10 hover:-translate-y-1 relative overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/5 to-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity" />

              <div className="relative z-10">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="h-12 w-12 rounded-full bg-gradient-to-tr from-indigo-600 to-purple-600 flex items-center justify-center text-lg font-bold text-white shadow-lg">
                      {member.name.charAt(0).toUpperCase()}
                    </div>
                    <div>
                      <h3 className="font-semibold text-lg text-white">
                        {member.name}
                      </h3>
                      <span className="text-xs uppercase tracking-wider text-gray-500 font-medium">
                        {member.role}
                      </span>
                    </div>
                  </div>
                  <div
                    className={`px-3 py-1 rounded-full text-xs font-medium border ${getWorkloadColor(
                      member.assignedTasksCount || 0
                    )}`}
                  >
                    {member.assignedTasksCount || 0} Tasks
                  </div>
                </div>

                <div className="space-y-3 mt-4">
                  <div className="flex items-center gap-2 text-sm text-gray-400 group-hover:text-gray-300 transition-colors">
                    <Mail className="w-4 h-4" />
                    <span>{member.email}</span>
                  </div>

                  {/* Workload Indicator */}
                  <div className="mt-4">
                    <div className="flex justify-between text-xs text-gray-500 mb-1">
                      <span>Workload</span>
                      <span className={member.assignedTasksCount > 4 ? "text-red-400" : "text-green-400"}>
                        {member.assignedTasksCount > 4 ? "High" : "Optimal"}
                      </span>
                    </div>
                    <div className="h-1.5 w-full bg-gray-700/50 rounded-full overflow-hidden">
                      <div
                        className={`h-full rounded-full transition-all duration-500 ${member.assignedTasksCount > 4
                          ? "bg-red-500"
                          : member.assignedTasksCount > 2
                            ? "bg-yellow-500"
                            : "bg-green-500"
                          }`}
                        style={{
                          width: `${Math.min(
                            ((member.assignedTasksCount || 0) / 10) * 100,
                            100
                          )}%`,
                        }}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {!loading && filteredMembers.length === 0 && (
        <div className="text-center py-20">
          <div className="bg-gray-800/50 rounded-full p-6 inline-block mb-4">
            <Search className="w-8 h-8 text-gray-600" />
          </div>
          <h3 className="text-xl font-medium text-gray-300">No members found</h3>
          <p className="text-gray-500 mt-2">Try adjusting your filters or search terms.</p>
        </div>
      )}
    </div>
  );
};

export default TeamDirectory;
