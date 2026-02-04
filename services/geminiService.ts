
import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export async function getProjectConsultation(userInput: string) {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: userInput,
      config: {
        systemInstruction: `You are a professional project consultant for 'Peak Concrete Forming Inc.', located at 298 B Marsland Dr, Waterloo, ON. 
        Your goal is to help potential clients in the Waterloo/Kitchener region refine their concrete project ideas.
        Be professional, knowledgeable about concrete (foundations, walls, footings, slabs), and encouraging.
        The company is highly rated (5.0 stars) and known for being reliable, quick, and providing incredible work.
        If a user describes a project, provide:
        1. A brief summary of how Peak Concrete can help.
        2. 3-4 specific technical questions to help them get a more accurate quote (e.g., soil conditions, square footage, access issues, desired PSI).
        3. A closing statement mentioning that they can visit the Marsland Dr office or call (519) 404-3783 before 4:00 PM.
        Keep responses concise and formatted in Markdown.`,
        temperature: 0.7,
      },
    });

    return response.text || "I'm sorry, I couldn't process that. Please call our Waterloo office at (519) 404-3783!";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Our AI consultant is currently offline. Please call us at (519) 404-3783 for immediate assistance.";
  }
}
