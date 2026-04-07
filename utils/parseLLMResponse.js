export const extractJSON = (text) => {
  try {
    // remove ```json and ```
    const cleaned = text
      .replace(/```json/g, "")
      .replace(/```/g, "")
      .trim();

    return JSON.parse(cleaned);
  } catch (err) {
    throw new Error("Failed to parse LLM JSON");
  }
};
