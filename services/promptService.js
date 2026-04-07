export const buildPrompt = (question, docs) => {
  // 1. Build context string
  const context = docs
    .map((doc, index) => {
      return `Doc ${index + 1} (ID: ${doc.id}):
Title: ${doc.title}
Content: ${doc.content}`;
    })
    .join("\n\n");

  // 2. Build final prompt
  return `
You are a strict AI assistant.

You MUST follow these rules:
- Answer ONLY using the provided context.
- Do NOT use any external knowledge.
- If the answer is not found in the context, respond with:
  "Answer not found in provided documents."

Return response in STRICT JSON format:
{
  "answer": string,
  "sources": string[],
  "confidence": "high" | "medium" | "low"
}

Context:
${context}

Question:
${question}
`;
};
