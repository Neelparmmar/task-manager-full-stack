// routes/authRouter.js
import express from "express";
import { logoutUser, signIn, signUp } from "../controllers/authController.js";

const router = express.Router();
router.post("/signup", signUp);
router.post("/signin", signIn);
router.post("/logout", logoutUser);

export default router;
