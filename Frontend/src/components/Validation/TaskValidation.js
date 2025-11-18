import * as Yup from "yup";

export const ValidationSchema = Yup.object({
  taskName: Yup.string()
    .required("Task name is required")
    .min(3, "Task name must be at least 3 characters"),
  status: Yup.string().required("Task Status is required"),
  priority: Yup.string().required("Priority is required"),
  dueDate: Yup.date().required("Due date is required"),
  file: Yup.mixed().required("File is required"),
});
