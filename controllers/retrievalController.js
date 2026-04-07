import { retrieveDocs } from "../services/retrievalService.js";

export const debugRetrieve = async (req, res, next) => {
  try {
    const { question } = req.body;

    if (!question) {
      return res.status(400).json({ error: "Question is required" });
    }

    const docs = await retrieveDocs(question);

    const result = docs.map((d) => ({
      id: d.id,
      title: d.title,
      score: d.score,
    }));

    res.json(result);
  } catch (err) {
    next(err);
  }
};
