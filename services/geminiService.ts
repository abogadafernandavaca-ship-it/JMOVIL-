
import { GoogleGenAI } from "@google/genai";

export class GeminiService {
  private ai: GoogleGenAI;

  constructor() {
    this.ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
  }

  async generateConceptNote(prompt: string): Promise<string> {
    const systemInstruction = `
      You are an expert grant writer specializing in UN Women's Women's Peace & Humanitarian Fund (WPHF) - Rapid Response Window (RRW). 
      Your goal is to help translate the strategy for "Red de Mujeres Mediadoras & J-Móvil" into a compelling English Concept Note.
      
      The strategy involves:
      1. Using Feminist AI (J-Móvil) to audit impunity in gender violence cases.
      2. Strengthening a local mediation network in San Antonio de Pichincha.
      3. Creating an Inclusive Governance Index (IGI) for political advocacy (Track 2).
      
      Respond professionally in English, focusing on "Urgency", "Political Influence", and "Innovation".
    `;

    try {
      const response = await this.ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: prompt,
        config: {
          systemInstruction,
          temperature: 0.7,
        },
      });
      return response.text || "Sorry, I couldn't generate a response.";
    } catch (error) {
      console.error("Gemini Error:", error);
      return "An error occurred while connecting to the AI Strategist.";
    }
  }
}
