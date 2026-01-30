const TaskStatusChart = ({ tasks = [] }) => {
  const statusCount = {
    todo: 0,
    inProgress: 0,
    review: 0,
    done: 0,
  };

  tasks.forEach(t => statusCount[t.status]++);

  return (
    <ul>
      {Object.keys(statusCount).map(key => (
        <li key={key}>
          {key.toUpperCase()}: {statusCount[key]}
        </li>
      ))}
    </ul>
  );
};

export default TaskStatusChart;
