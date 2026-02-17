
import { GoogleGenAI, Type } from "@google/genai";

// Fix: Use direct named parameter without fallback as per guidelines
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getAIConciergeRecommendation = async (userPreference: string) => {
  try {
    // Fix: Using ai.models.generateContent with model and prompt as required
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `User wants a recommendation for an invitation card. User request: "${userPreference}". 
      Based on the EDC aesthetic (Premium, Minimalist, Craftsmanship), suggest a style or concept. 
      Limit response to 2 paragraphs. Start with "We suggest..."`,
      config: {
        temperature: 0.7,
        topP: 0.9,
      },
    });
    // Fix: Access response.text directly (it's a property)
    return response.text;
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Our concierge is temporarily offline. Please contact our flagship store for personalized assistance.";
  }
};
