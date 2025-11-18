import { useNavigate } from "react-router-dom";
import "./TaskHeader.css";
import { toast } from "react-toastify";
// import { useContext } from "react";
// import TaskContext from "../../context/TaskContext";
const TaskHeader = () => {
  const navigate = useNavigate();
  // const { setTask } = useContext(TaskContext);
  const user = JSON.parse(localStorage.getItem("user"));
  const handleLogout = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("token");
    toast.success("Successfully LoggedOut.");
    navigate("/signin");
  };
  return (
    <div className="task-layout-header">
      <h1>Task Manager</h1>

      <div className="user-info">
        <span className="user-name">{user?.name || "guest"}</span>

        <div className="dropdown">
          <button className="logout-btn" onClick={handleLogout}>
            Logout
          </button>
        </div>
      </div>
    </div>
  );
};

export default TaskHeader;
