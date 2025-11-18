import Task from "../models/taskModel.js";

export const getTasks = async (req, res) => {
  try {
    const tasks = await Task.find({ user: req.user._id }).sort({
      createdAt: -1,
    });
    res.status(200).json({ success: true, data: tasks });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

export const getTaskById = async (req, res) => {
  try {
    const task = await Task.findOne({
      _id: req.params.id,
      user: req.user._id,
    });
    if (!task)
      return res
        .status(404)
        .json({ message: "Task not found or unauthorized" });

    res.status(200).json({ success: true, data: task });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};
export const createTask = async (req, res) => {
  try {
    const { taskName, status, priority, dueDate } = req.body;
    const file = req.file ? req.file.filename : null;
    const newTask = await Task.create({
      user: req.user._id,
      taskName,
      status,
      priority,
      dueDate,
      file,
    });

    res.status(201).json({
      success: true,
      message: "Task created successfully",
      data: newTask,
    });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

export const updateTask = async (req, res) => {
  try {
    const { taskName, status, priority, dueDate } = req.body;
    const file = req.file ? req.file.filename : undefined;

    const updateFields = {
      taskName,
      status,
      priority,
      dueDate,
    };

    if (file) {
      updateFields.file = file;
    }

    const task = await Task.findOneAndUpdate(
      { _id: req.params.id, user: req.user._id },
      updateFields,
      { new: true, runValidators: true }
    );

    if (!task)
      return res
        .status(404)
        .json({ message: "Task not found or unauthorized" });

    res.status(200).json({
      success: true,
      message: "Task updated successfully",
      data: task,
    });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

export const deleteTask = async (req, res) => {
  try {
    const task = await Task.findOneAndDelete({
      _id: req.params.id,
      user: req.user._id,
    });

    if (!task)
      return res
        .status(404)
        .json({ message: "Task not found or unauthorized" });

    res
      .status(200)
      .json({ success: true, message: "Task deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};
