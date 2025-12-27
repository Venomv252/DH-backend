import express from "express";
import { createGuest } from "../controllers/guestcontroller.js";

const router = express.Router();

router.post("/create", createGuest);

export default router;
