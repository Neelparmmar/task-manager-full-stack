import "./TaskRadio.css";
const TaskRadio = ({ formik }) => {
  return (
    <div className="task-layout-radio">
      <label>
        <input
          type="radio"
          name="priority"
          value="high"
          checked={formik.values.priority === "high"}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
        />
        High Priority
      </label>
      <label>
        <input
          type="radio"
          name="priority"
          value="low"
          checked={formik.values.priority === "low"}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
        />
        Low Priority
      </label>
    </div>
  );
};

export default TaskRadio;
