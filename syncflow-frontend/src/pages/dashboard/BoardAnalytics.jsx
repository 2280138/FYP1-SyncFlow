import DashboardLayout from "../../components/layouts/DashboardLayout";
import TaskStatusChart from "../../components/charts/TaskStatusChart";

const BoardAnalytics = () => {
  return (
    <DashboardLayout>
      <div className="view-header">
        <h1 className="view-title">Board Analytics</h1>
        <p className="view-subtitle">Project insights</p>
      </div>

      <div className="chart-card">
        <h3 className="chart-title">Task Distribution</h3>
        <TaskStatusChart />
      </div>
    </DashboardLayout>
  );
};

export default BoardAnalytics;
