import "./TaskLayout.css";
import "react-datepicker/dist/react-datepicker.css";
import TaskForm from "../../components/TaskForm/TaskForm";
import TaskList from "../../components/TaskList/TaskList";
import TaskHeader from "../../components/TaskHeader/TaskHeader";
import TaskContext from "../../context/TaskContext";
import { Outlet } from "react-router-dom";
const TaskLayout = () => {
  return (
    <div className="task-layout-container">
      <TaskHeader />
      {/* <TaskForm setTask={setTask} /> */}
      {/* <TaskList task={task} setTask={setTask} /> */}
      <Outlet />
    </div>
  );
};

export default TaskLayout;
