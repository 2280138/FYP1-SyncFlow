const WorkloadChart = ({ tasks = [] }) => {
  const workload = {};

  tasks.forEach(task => {
    const user = task.assignedTo?.name || "Unassigned";
    workload[user] = (workload[user] || 0) + 1;
  });

  return (
    <div>
      {Object.keys(workload).map(user => (
        <p key={user}>{user}: {workload[user]} tasks</p>
      ))}
    </div>
  );
};

export default WorkloadChart;
