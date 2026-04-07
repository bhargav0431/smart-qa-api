import express from "express";
import { testDB } from "../controllers/debugController.js";

const router = express.Router();

router.get("/test-db", testDB);

export default router;
