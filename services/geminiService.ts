
import { GoogleGenAI, Type } from "@google/genai";
import { Detection } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const generateImpactReport = async (detections: Detection[]): Promise<string> => {
  const model = 'gemini-3-flash-preview';
  
  const detectionSummary = detections.map(d => 
    `- ${d.type} at ${d.timestamp.toLocaleTimeString()} with ${Math.round(d.confidence * 100)}% confidence`
  ).join('\n');

  const prompt = `
    Analyze the following acoustic monitoring data from a tropical rainforest and generate a professional, high-impact environmental report.
    
    DATA LOG:
    ${detectionSummary}

    REQUIREMENTS:
    1. Provide a concise summary of the forest health.
    2. Identify specific threats if present (Chainsaws, Gunshots).
    3. Suggest immediate conservation actions.
    4. Maintain a professional, urgent, yet scientific tone.
    5. Return the result in clean Markdown.
  `;

  try {
    const response = await ai.models.generateContent({
      model: model,
      contents: prompt,
      config: {
        temperature: 0.7,
        topP: 0.95,
      }
    });

    return response.text || "Failed to generate report text.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    throw new Error("Failed to generate impact report.");
  }
};
