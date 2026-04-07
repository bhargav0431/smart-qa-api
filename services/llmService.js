import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

export const generateAnswer = async (prompt) => {
  const model = genAI.getGenerativeModel({
    model: "gemma-3-4b-it", // Lightweight and often has different quota limits
  });

  const result = await model.generateContent(prompt);

  const response = await result.response;
  return response.text();
};
