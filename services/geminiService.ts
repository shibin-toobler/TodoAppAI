
import { GoogleGenAI, Type } from "@google/genai";
import { AIResponse } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const enhanceTaskWithAI = async (title: string): Promise<AIResponse> => {
  if (!process.env.API_KEY) {
    throw new Error("API Key not found");
  }

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Break down the following task into a clear description and a list of actionable sub-tasks: "${title}"`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            description: {
              type: Type.STRING,
              description: "A clear and concise description of the task.",
            },
            subTasks: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "A list of 3-5 actionable sub-tasks.",
            },
          },
          required: ["description", "subTasks"],
        },
      },
    });

    const jsonStr = response.text.trim();
    return JSON.parse(jsonStr) as AIResponse;
  } catch (error) {
    console.error("Gemini AI error:", error);
    throw error;
  }
};
