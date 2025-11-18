import { useNavigate } from "react-router-dom";
import "./TaskList.css";
import useAxios from "../../hooks/useAxios";
import { useContext } from "react";
import TaskContext from "../../context/TaskContext";
const TaskList = () => {
  const axiosAuth = useAxios();
  const navigate = useNavigate();
  const { task, fetchTasks } = useContext(TaskContext);

  const handleDelete = async (id) => {
    console.log(id);
    try {
      await axiosAuth.delete(`tasks/${id}`);
      fetchTasks();
    } catch (err) {
      console.log("Delete error:", err);
    }

    // setTask((prev) => prev.filter((val) => val._id !== id));
  };
  return (
    <div className="task-list-container">
      <div className="task-list-button">
        <button className="add-button" onClick={() => navigate(`/addtask`)}>
          Add Task
        </button>
      </div>
      <table className="task-list-table">
        <thead>
          <tr>
            <th className="taskimage-col">TaskImage</th>
            <th className="task-col">Task</th>
            <th className="status-col">Status</th>
            <th className="priority-col">Priority</th>
            <th className="date-col">Due Date</th>
            <th className="actions-col">Actions</th>
          </tr>
        </thead>
        <tbody className="task-list-body">
          {task?.length === 0 ? (
            <tr>
              <td colSpan="6" className="no-task">
                No task available
              </td>
            </tr>
          ) : (
            task.map((val) => (
              <tr key={val._id}>
                <td>
                  <a
                    href={`http://localhost:3000/uploads/${val.file}`}
                    target="_blank"
                  >
                    <img
                      className="task-image"
                      src={`http://localhost:3000/uploads/${val.file}`}
                      alt="task"
                    />
                  </a>{" "}
                </td>

                <td>{val.taskName}</td>

                <td>
                  <span
                    className={`status status-${val.status.replace(
                      /\s+/g,
                      ""
                    )}`}
                  >
                    {val.status}
                  </span>
                </td>

                <td>
                  <span
                    className={`priority priority-${
                      val.priority.split("-")[0]
                    }`}
                  >
                    {val.priority}
                  </span>
                </td>

                <td>{new Date(val.dueDate).toLocaleDateString()}</td>

                <td>
                  <div className="task-action">
                    <button
                      className="btn-edit"
                      onClick={() => navigate(`/edittask/${val._id}`)}
                    >
                      Edit
                    </button>
                    <button
                      className="btn-delete"
                      onClick={() => handleDelete(val._id)}
                    >
                      Delete
                    </button>
                  </div>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
};

export default TaskList;
