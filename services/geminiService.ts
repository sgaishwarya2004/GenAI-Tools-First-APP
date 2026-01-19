
import { GoogleGenAI, GenerateContentResponse } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

// Fix: Upgrade to gemini-3-pro-preview for expert-level tutoring reasoning
export const getTutorResponse = async (userMessage: string, history: {role: string, parts: {text: string}[]}[]) => {
  try {
    const response: GenerateContentResponse = await ai.models.generateContent({
      model: 'gemini-3-pro-preview',
      contents: [
        ...history,
        { role: 'user', parts: [{ text: userMessage }] }
      ],
      config: {
        systemInstruction: "You are Lumina, a friendly, encouraging, and expert AI tutor. Your goal is to help students learn by explaining complex concepts simply. Use analogies, ask Socratic questions, and always be supportive. Keep responses concise but thorough.",
        temperature: 0.7,
        topP: 0.95,
      },
    });

    return response.text;
  } catch (error) {
    console.error("Error fetching Gemini response:", error);
    return "I'm sorry, I'm having a bit of a brain fog moment. Could you try asking that again?";
  }
};