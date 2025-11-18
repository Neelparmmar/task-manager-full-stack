import { useNavigate } from "react-router-dom";
import TaskHeader from "../TaskHeader/TaskHeader";
import TaskForm from "./TaskForm";

const TaskAdd = () => {
  const navigate = useNavigate();
  return (
    <div className="task-add-container">
      {/* <TaskHeader /> */}
      <h2 className="edit-title">Add Task</h2>

      <TaskForm />
      <p className="edit-btn" onClick={() => navigate(-1)}>
        {`<-- Go Back`}
      </p>
    </div>
  );
};

export default TaskAdd;
