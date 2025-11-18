import { useContext, useRef, useState } from "react";
import { useFormik } from "formik";
import TaskFileInput from "./TaskFileInput";
import Select from "react-select";
import DatePicker from "react-datepicker";
import TaskRadio from "./TaskRadio";
import { ValidationSchema } from "../Validation/TaskValidation";
import "./TaskForm.css";
import { useNavigate } from "react-router-dom";
import useAxios from "../../hooks/useAxios";
import TaskContext from "../../context/TaskContext";
import { toast } from "react-toastify";

const TaskForm = ({ initialData = null, isEdit = false }) => {
  const { fetchTasks } = useContext(TaskContext);
  const [errorMsg, setErrorMsg] = useState("");

  const fileInputRef = useRef(null);
  const axiosAuth = useAxios();
  const navigate = useNavigate();

  const formik = useFormik({
    initialValues: {
      taskName: initialData?.taskName || "",
      status: initialData?.status || "",
      priority: initialData?.priority || "",
      dueDate: initialData?.dueDate ? new Date(initialData.dueDate) : null,
      file: initialData?.file || null,
    },
    validationSchema: ValidationSchema,

    onSubmit: async (values) => {
      try {
        const formData = new FormData();
        formData.append("taskName", values.taskName);
        formData.append("status", values.status);
        formData.append("priority", values.priority);
        formData.append("dueDate", values.dueDate.toISOString());

        if (values.file instanceof File) {
          formData.append("file", values.file);
        }

        if (isEdit) {
          await axiosAuth.put(`/tasks/${initialData._id}`, formData, {
            headers: { "Content-Type": "multipart/form-data" },
          });
          toast.success("Task updated successfully");
        } else {
          await axiosAuth.post(`/tasks`, formData, {
            headers: { "Content-Type": "multipart/form-data" },
          });
          toast.success("Task added successfully");
        }

        fetchTasks();
        navigate("/");
      } catch (error) {
        console.error("Task error:", error);
        setErrorMsg(error.response?.data?.message || "Something went wrong");
      }
    },
  });

  const options = [
    { value: "pending", label: "Pending" },
    { value: "in-progress", label: "In Progress" },
    { value: "completed", label: "Completed" },
  ];

  return (
    <>
      {errorMsg && <div className="error-banner">{errorMsg}</div>}

      <form className="task-layout-add" onSubmit={formik.handleSubmit}>
        <input
          type="text"
          name="taskName"
          placeholder="Task Name"
          className="task-layout-input"
          value={formik.values.taskName}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
        />
        {formik.touched.taskName && formik.errors.taskName && (
          <p className="error">{formik.errors.taskName}</p>
        )}

        <div className="task-row">
          <div className="task-col">
            <Select
              options={options}
              placeholder="Task status"
              name="status"
              value={
                options.find((opt) => opt.value === formik.values.status) ||
                null
              }
              onChange={(option) =>
                formik.setFieldValue("status", option.value)
              }
              className="task-form-select"
              onBlur={() => formik.setFieldTouched("status", true)}
            />
            {formik.touched.status && formik.errors.status && (
              <p className="error">{formik.errors.status}</p>
            )}
          </div>

          <div className="task-col">
            <TaskRadio formik={formik} />
            {formik.touched.priority && formik.errors.priority && (
              <p className="error">{formik.errors.priority}</p>
            )}
          </div>
        </div>

        <div className="task-row">
          <div className="task-col">
            <TaskFileInput
              fileInputRef={fileInputRef}
              isEdit={isEdit}
              formik={formik}
            />
            {formik.touched.file && formik.errors.file && (
              <p className="error">{formik.errors.file}</p>
            )}
          </div>

          <div className="task-col">
            <DatePicker
              selected={formik.values.dueDate}
              onChange={(date) => formik.setFieldValue("dueDate", date)}
              placeholderText="Select Due Date"
              minDate={new Date()}
              className="task-date-input"
              dateFormat="dd/MM/yyyy"
              onBlur={() => formik.setFieldTouched("dueDate", true)}
            />
            {formik.touched.dueDate && formik.errors.dueDate && (
              <p className="error">{formik.errors.dueDate}</p>
            )}
          </div>
        </div>

        <button className="task-layout-btn" type="submit">
          {isEdit ? "Edit Task" : "Add Task"}
        </button>
      </form>
    </>
  );
};

export default TaskForm;
