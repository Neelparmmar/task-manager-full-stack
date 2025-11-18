import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import TaskForm from "./TaskForm";
import useAxios from "../../hooks/useAxios";
import "./TaskEdit.css";

const TaskEdit = () => {
  const [taskData, setTaskData] = useState(null);
  const { id } = useParams();
  const [error, setError] = useState(null);

  const axiosAuth = useAxios();
  const navigate = useNavigate();

  useEffect(() => {
    const fetchTask = async () => {
      try {
        setTaskData(null);
        setError(null);

        const res = await axiosAuth.get(`/tasks/${id}`);
        setTaskData(res?.data?.data);
      } catch (err) {
        console.error("Error fetching task:", err.response?.data || err);
        setError("Failed to fetch task. Please try again.");
      }
    };

    fetchTask();
  }, [id]);

  if (error) {
    return (
      <p className="loading" style={{ color: "red", textAlign: "center" }}>
        {error}
      </p>
    );
  }
  if (!taskData) {
    return <p className="loading">Loading task data...</p>;
  }

  return (
    <div>
      <h2 className="edit-title">Edit Task</h2>
      <TaskForm initialData={taskData} isEdit={true} />
      <p className="edit-btn" onClick={() => navigate(-1)}>
        {`<-- Go Back`}
      </p>
    </div>
  );
};

export default TaskEdit;
