import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || '' });

/**
 * Smart Search: Converts natural language query into filter criteria.
 */
export async function smartSearch(userQuery: string) {
  if (!userQuery.trim()) return null;

  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `Translate this user search query into a structured filter for a mentor directory at UIN Alauddin Makassar.
    User Query: "${userQuery}"`,
    config: {
      systemInstruction: "You are a database query assistant. Categorize the user's need into fields: category, minPrice, maxPrice, location, and keyTerms. If a field is unknown, leave it null.",
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          category: { type: Type.STRING },
          minPrice: { type: Type.NUMBER },
          maxPrice: { type: Type.NUMBER },
          location: { type: Type.STRING },
          keyTerms: { type: Type.ARRAY, items: { type: Type.STRING } }
        }
      }
    }
  });

  try {
    return JSON.parse(response.text);
  } catch (e) {
    console.error("Failed to parse Gemini response", e);
    return null;
  }
}

/**
 * Auto-Moderation: Validates mentor profile content.
 */
export async function moderateProfile(bio: string, description: string) {
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `Validate this mentor profile for spam, fraud, or inappropriate content.
    Bio: ${bio}
    Description: ${description}`,
    config: {
      systemInstruction: "You are a content moderator. Evaluate if the content is safe and professional. Return safe: boolean and reason: string.",
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          safe: { type: Type.BOOLEAN },
          reason: { type: Type.STRING }
        },
        required: ["safe", "reason"]
      }
    }
  });

  try {
    return JSON.parse(response.text);
  } catch (e) {
    console.error("Failed to parse moderation response", e);
    return { safe: false, reason: "Error parsing moderation result" };
  }
}
