import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({
  apiKey: import.meta.env.VITE_GEMINI_API_KEY,
});

export const askAI = async (message) => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: `
Give short, point-to-point answers only.
No paragraphs.
Keep it concise and clear.

Question: ${message}
      `,
    });

    return response.text;
  } catch (error) {
    console.error("FULL ERROR:", error);
    return "❌ Error using AI";
  }
};