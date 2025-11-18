import { useEffect, useState } from "react";
import TaskContext from "./TaskContext";
import useAxios from "../hooks/useAxios";

const TaskProvider = ({ children }) => {
  const [task, setTask] = useState([]);
  const axiosAuth = useAxios();

  const fetchTasks = async () => {
    try {
      const res = await axiosAuth.get("/tasks");
      setTask(res.data.data);
    } catch (err) {
      console.error("Error fetching tasks:", err);
    }
  };
  useEffect(() => {
    fetchTasks();
  }, []);

  return (
    <TaskContext.Provider value={{ fetchTasks, task }}>
      {children}
    </TaskContext.Provider>
  );
};

export default TaskProvider;
