
import { GoogleGenAI, Type } from "@google/genai";
import { AppLevel } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });

export const getDailyWord = async (level: AppLevel) => {
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `Generate a daily word for an English learner at ${level} level. Include the word, Arabic translation, and an example sentence.`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          word: { type: Type.STRING },
          translation: { type: Type.STRING },
          example: { type: Type.STRING }
        },
        required: ["word", "translation", "example"]
      }
    }
  });
  return JSON.parse(response.text);
};

export const getGrammarExplanation = async (topic: string) => {
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `Explain the English grammar topic: "${topic}" simply in Arabic and English.`,
  });
  return response.text;
};
