import express from "express";
import {
  createTask,
  getTasks,
  getTaskById,
  updateTask,
  deleteTask,
} from "../controllers/taskController.js";

import { protect } from "../middlewares/authMiddleware.js";
import upload from "../utils/fileUpload.js";

const router = express.Router();

router
  .route("/")
  .post(protect, upload.single("file"), createTask)
  .get(protect, getTasks);

router
  .route("/:id")
  .get(protect, getTaskById)
  .put(protect, upload.single("file"), updateTask)
  .delete(protect, deleteTask);

export default router;
