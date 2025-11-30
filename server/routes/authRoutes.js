import express from "express";
// import { Login, register } from "../controllers/auth.controller.js";
import { Login, register } from "../controllers/authController.js";
const router = express.Router();

router.post("/register", register);
router.post("/login", Login);

export default router;
