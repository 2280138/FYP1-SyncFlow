import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Legend,
} from "recharts";

const COLORS = {
  completed: "#22c55e",
  inProgress: "#eab308",
  pending: "#ef4444",
  review: "#3b82f6",
};

const DashboardCharts = ({ stats }) => {
  // Prepare hours data
  const hoursData = [
    { name: "Estimated", hours: stats?.totalEstimatedHours || 0 },
    { name: "Completed", hours: stats?.completedHours || 0 },
  ];

  // Prepare task completion data
  const taskData = [
    { name: "Completed", value: stats?.statusCounts?.done || 0 },
    { name: "In Progress", value: stats?.statusCounts?.inProgress || 0 },
    { name: "In Review", value: stats?.statusCounts?.review || 0 },
    { name: "Pending", value: stats?.statusCounts?.todo || 0 },
  ].filter((d) => d.value > 0);

  const pieColors = ["#22c55e", "#eab308", "#3b82f6", "#ef4444"];

  // Team workload data
  const workloadData = stats?.teamWorkload || [];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* Hours Chart */}
      <div className="bg-white dark:bg-gray-800 p-5 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700">
        <h4 className="mb-4 font-semibold text-gray-700 dark:text-gray-200">
          📊 Hours Overview
        </h4>
        <ResponsiveContainer width="100%" height={220}>
          <BarChart data={hoursData}>
            <XAxis
              dataKey="name"
              tick={{ fill: '#6b7280', fontSize: 12 }}
              axisLine={{ stroke: '#e5e7eb' }}
            />
            <YAxis
              tick={{ fill: '#6b7280', fontSize: 12 }}
              axisLine={{ stroke: '#e5e7eb' }}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: '#1f2937',
                border: 'none',
                borderRadius: '12px',
                color: '#fff',
              }}
            />
            <Bar
              dataKey="hours"
              fill="url(#hoursGradient)"
              radius={[8, 8, 0, 0]}
            />
            <defs>
              <linearGradient id="hoursGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#6366f1" />
                <stop offset="100%" stopColor="#8b5cf6" />
              </linearGradient>
            </defs>
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Task Completion Pie */}
      <div className="bg-white dark:bg-gray-800 p-5 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700">
        <h4 className="mb-4 font-semibold text-gray-700 dark:text-gray-200">
          🎯 Task Distribution
        </h4>
        <ResponsiveContainer width="100%" height={220}>
          <PieChart>
            <Pie
              data={taskData}
              dataKey="value"
              nameKey="name"
              cx="50%"
              cy="50%"
              outerRadius={75}
              innerRadius={45}
              paddingAngle={3}
            >
              {taskData.map((_, i) => (
                <Cell
                  key={i}
                  fill={pieColors[i % pieColors.length]}
                  stroke="none"
                />
              ))}
            </Pie>
            <Tooltip
              contentStyle={{
                backgroundColor: '#1f2937',
                border: 'none',
                borderRadius: '12px',
                color: '#fff',
              }}
            />
            <Legend
              wrapperStyle={{ fontSize: '12px' }}
              iconType="circle"
            />
          </PieChart>
        </ResponsiveContainer>
      </div>

      {/* Team Workload */}
      <div className="bg-white dark:bg-gray-800 p-5 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700">
        <h4 className="mb-4 font-semibold text-gray-700 dark:text-gray-200">
          👥 Team Workload
        </h4>
        {workloadData.length > 0 ? (
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={workloadData} layout="vertical">
              <XAxis
                type="number"
                tick={{ fill: '#6b7280', fontSize: 12 }}
                axisLine={{ stroke: '#e5e7eb' }}
              />
              <YAxis
                type="category"
                dataKey="name"
                width={80}
                tick={{ fill: '#6b7280', fontSize: 12 }}
                axisLine={{ stroke: '#e5e7eb' }}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#1f2937',
                  border: 'none',
                  borderRadius: '12px',
                  color: '#fff',
                }}
              />
              <Bar
                dataKey="tasks"
                fill="url(#workloadGradient)"
                radius={[0, 8, 8, 0]}
              />
              <defs>
                <linearGradient id="workloadGradient" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#06b6d4" />
                  <stop offset="100%" stopColor="#3b82f6" />
                </linearGradient>
              </defs>
            </BarChart>
          </ResponsiveContainer>
        ) : (
          <div className="flex items-center justify-center h-[220px] text-gray-400">
            No workload data available
          </div>
        )}
      </div>
    </div>
  );
};

export default DashboardCharts;
