import { getAllDocuments } from "../models/documentModel.js";
import { getEmbedding } from "./embeddingService.js";
import { cosineSimilarity } from "../utils/similarity.js";

export const retrieveDocs = async (question, topK = 3) => {
  // 1. Embed question
  const queryEmbedding = await getEmbedding(question);

  // 2. Fetch all docs
  const docs = await getAllDocuments();

  // 3. Score each doc
  const scoredDocs = docs.map((doc) => {
    const docEmbedding = JSON.parse(doc.embedding);

    const score = cosineSimilarity(queryEmbedding, docEmbedding);

    return {
      ...doc,
      score,
    };
  });

  // 4. Sort descending
  scoredDocs.sort((a, b) => b.score - a.score);

  // 5. Return top K
  return scoredDocs.slice(0, topK);
};
