import { GoogleGenAI, Type } from "@google/genai";
import { QuoteRequest, QuoteResponse } from '../types';

// Safely access process.env.API_KEY
const apiKey = (typeof process !== 'undefined' && process.env.API_KEY) || '';

// Initialize Gemini
let ai: GoogleGenAI | null = null;
if (apiKey) {
  ai = new GoogleGenAI({ apiKey });
}

export const generateSmartQuote = async (data: QuoteRequest): Promise<QuoteResponse> => {
  if (!ai) {
    // Fallback if no API key is present
    await new Promise(resolve => setTimeout(resolve, 1500));
    return {
      estimatedCost: "$1,200 - $1,500",
      estimatedTime: "3-5 Business Days",
      recommendedService: "Standard Ground Freight",
      analysis: "Estimated based on standard mileage rates. Please provide a valid API Key for real-time AI analysis."
    };
  }

  try {
    const prompt = `
      Act as a logistics expert for Express Route LLC. Analyze this shipping request:
      Origin: ${data.origin}
      Destination: ${data.destination}
      Weight: ${data.weight} kg
      Dimensions: ${data.dimensions}
      Type: ${data.type}
      Notes: ${data.notes}

      Provide a realistic estimate for shipping cost, time, and the best service type (e.g., Air Freight, Ground, Ocean).
      Explain the reasoning briefly in the analysis.
    `;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            estimatedCost: { type: Type.STRING, description: "Cost range e.g. $500-$600" },
            estimatedTime: { type: Type.STRING, description: "Time range e.g. 2-3 days" },
            recommendedService: { type: Type.STRING, description: "Best service name" },
            analysis: { type: Type.STRING, description: "Brief explanation" },
          },
          required: ["estimatedCost", "estimatedTime", "recommendedService", "analysis"]
        }
      }
    });

    const resultText = response.text;
    if (!resultText) throw new Error("No response from AI");

    return JSON.parse(resultText) as QuoteResponse;

  } catch (error) {
    console.error("Gemini Quote Error:", error);
    // Fallback error response
    return {
      estimatedCost: "Calculation Failed",
      estimatedTime: "N/A",
      recommendedService: "Contact Support",
      analysis: "We could not generate an automated quote at this time. Please contact our support team."
    };
  }
};