import express from "express";
import { testDB } from "../controllers/debugController.js";
import { testEmbedding } from "../controllers/debugController.js";
import { debugRetrieve } from "../controllers/retrievalController.js";
import { debugPrompt } from "../controllers/debugController.js";
import { debugLLM } from "../controllers/debugController.js";

const router = express.Router();

router.get("/test-db", testDB);
router.post("/embedding", testEmbedding);
router.post("/retrieve", debugRetrieve);
router.post("/prompt", debugPrompt);
router.post("/llm", debugLLM);

export default router;
