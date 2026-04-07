import { retrieveDocs } from "../services/retrievalService.js";
import { buildPrompt } from "../services/promptService.js";
import { generateAnswer } from "../services/llmService.js";
import { extractJSON } from "../utils/parseLLMResponse.js";
import { responseSchema } from "../utils/responseSchema.js";
import { calculateConfidence } from "../utils/confidence.js";

// export const askQuestion = async (req, res, next) => {
//   try {
//     const { question } = req.body;

//     const start = Date.now();

//     if (!question) {
//       return res.status(400).json({ error: "Question is required" });
//     }

//     // 1. Retrieve
//     const docs = await retrieveDocs(question);

//     // 2. Build prompt
//     const prompt = buildPrompt(question, docs);

//     // 3. Call LLM
//     const raw = await generateAnswer(prompt);

//     // 4. Parse + validate
//     const parsed = extractJSON(raw);
//     const validated = responseSchema.parse(parsed);

//     // 5. Override confidence (IMPORTANT)
//     const confidence = calculateConfidence(docs);

//     // 6. Return final response
//     res.json({
//       answer: validated.answer,
//       sources: docs.map((d) => `doc_${d.id}`),
//       confidence,
//     });
//   } catch (err) {
//     next(err);
//   }
// };

export const askQuestion = async (req, res, next) => {
  try {
    const { question } = req.body;

    const start = Date.now(); // ✅ start timing

    if (!question) {
      return res.status(400).json({ error: "Question is required" });
    }

    // 1. Retrieve
    const docs = await retrieveDocs(question);

    // 2. Build prompt
    const prompt = buildPrompt(question, docs);

    // 3. Call LLM
    const raw = await generateAnswer(prompt);

    // 4. Parse + validate
    const parsed = extractJSON(raw);
    const validated = responseSchema.parse(parsed);

    // 5. Override confidence
    const confidence = calculateConfidence(docs);

    const latency = Date.now() - start;

    console.log({
      userId: req.user?.id, // safe access
      question: question.slice(0, 50),
      latencyMs: latency,
      confidence,
    });

    // 8. Return response
    res.json({
      answer: validated.answer,
      sources: docs.map((d) => `doc_${d.id}`),
      confidence,
    });
  } catch (err) {
    next(err);
  }
};
