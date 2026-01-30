import { useState } from "react";
import { createTask } from "../../services/task.service";

const QuickTaskModal = ({ onClose }) => {
  const [title, setTitle] = useState("");

  const submit = async () => {
    await createTask({ title });
    onClose();
  };

  return (
    <div className="modal-backdrop">
      <div className="modal">
        <h3>Create Task</h3>
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Task title"
        />
        <button onClick={submit}>Create</button>
      </div>
    </div>
  );
};

export default QuickTaskModal;
