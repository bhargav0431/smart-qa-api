import { pool } from "../config/dbconfig.js";
import { buildPrompt } from "../services/promptService.js";
import { retrieveDocs } from "../services/retrievalService.js";
import { extractJSON } from "../utils/parseLLMResponse.js";
import { responseSchema } from "../utils/responseSchema.js";

export const testDB = async (req, res, next) => {
  try {
    const [rows] = await pool.query("SELECT * FROM documents");
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "DB error" });
  }
};

import { getEmbedding } from "../services/embeddingService.js";

export const testEmbedding = async (req, res) => {
  try {
    const { text } = req.body;

    if (!text) {
      return res.status(400).json({ error: "Text is required" });
    }

    const embedding = await getEmbedding(text);

    res.json({
      length: embedding.length,
      sample: embedding.slice(0, 5), // show first 5 numbers
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Embedding failed" });
  }
};

export const debugPrompt = async (req, res) => {
  try {
    const { question } = req.body;

    const docs = await retrieveDocs(question);

    const prompt = buildPrompt(question, docs);

    res.json({ prompt });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Prompt generation failed" });
  }
};

import { generateAnswer } from "../services/llmService.js";

// export const debugLLM = async (req, res) => {
//   try {
//     const { question } = req.body;

//     const docs = await retrieveDocs(question);
//     const prompt = buildPrompt(question, docs);

//     const llmResponse = await generateAnswer(prompt);

//     res.json({ raw: llmResponse });
//   } catch (err) {
//     console.error(err);
//     res.status(500).json({ error: "LLM failed" });
//   }
// };

export const debugLLM = async (req, res) => {
  try {
    const { question } = req.body;

    const docs = await retrieveDocs(question);
    const prompt = buildPrompt(question, docs);

    const raw = await generateAnswer(prompt);

    // 🔥 Clean + parse
    const parsed = extractJSON(raw);

    // 🔥 Validate schema
    const validated = responseSchema.parse(parsed);

    res.json(validated);
  } catch (err) {
    console.error(err);

    res.status(500).json({
      error: "LLM parsing failed",
      details: err.message,
    });
  }
};
