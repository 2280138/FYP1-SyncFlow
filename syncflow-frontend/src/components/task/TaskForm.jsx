import { useState } from "react";
import { createTask } from "../../services/task.service";

const TaskForm = ({ onSuccess }) => {
  const [form, setForm] = useState({
    title: "",
    description: "",
    assignedTo: "",
    tshirtSize: "M",
  });

  const submit = async () => {
    await createTask(form);
    onSuccess();
  };

  return (
    <div>
      <input
        placeholder="Title"
        onChange={(e) => setForm({ ...form, title: e.target.value })}
      />
      <button onClick={submit}>Create Task</button>
    </div>
  );
};

export default TaskForm;
