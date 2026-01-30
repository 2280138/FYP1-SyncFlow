import { useState } from "react";
import QuickTaskModal from "./QuickTaskModal";

const QuickTaskButton = () => {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button className="btn-primary" onClick={() => setOpen(true)}>
        + Quick Task
      </button>
      {open && <QuickTaskModal onClose={() => setOpen(false)} />}
    </>
  );
};

export default QuickTaskButton;
