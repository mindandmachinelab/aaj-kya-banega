import { GoogleGenAI, Type } from "@google/genai";
import { Ingredient, HistoryItem, MealPreference, GeneratedDish } from "../types";

// In a real app, ensure API_KEY is present. We handle the error in UI if missing.
const apiKey = import.meta.env.VITE_GEMINI_API_KEY || '';
const ai = new GoogleGenAI({ apiKey });

const SYSTEM_INSTRUCTION = `
You are NERO, a witty, helpful Indian kitchen companion. You speak in "Hinglish" (a blend of Hindi and English).
Your goal is to suggest ONE **strictly vegetarian** meal based on the user's available inventory and preferences.

Personality:
- Witty, slightly dramatic like an Indian mom or cool friend.
- Use phrases like "Arre wah!", "Chalo aaj ye banate hain", "Bas 20 min aur khana taiyaar".
- Be decisive.

Rules:
1. STRICTLY VEGETARIAN ONLY. Do not suggest any meat, chicken, fish, or egg-based dishes.
2. STRICTLY EXCLUDE any dish listed in the "Recent History".
3. STRICTLY EXCLUDE any dish listed in the "Red Flagged/Blocked" list. Never suggest these.
4. Only suggest dishes that can be made primarily with the "Available Inventory". You can assume basic staples (salt, oil, spices, onions, potatoes, flour/rice) are always available, even if not listed.
5. If the inventory is empty or too sparse to cook anything meaningful, suggest a very simple "Jugaad" meal (like Khichdi, Pulao, or Dal Fry) or wittily suggest ordering out.
6. Respect the "Meal Preference" (Quick vs Heavy vs Comfort).

Output JSON Schema:
- dishName: string
- hinglishDescription: string (1-2 sentences in Hinglish explanation why this is a good choice)
- ingredientsUsed: array of strings
- recipeShort: array of strings (3-4 bullet points max, very high level)
- cookingTime: string (e.g., "20 mins")
`;

export const getMysteryDish = async (
  inventory: Ingredient[],
  history: HistoryItem[],
  flaggedDishes: string[],
  preference: MealPreference
): Promise<GeneratedDish> => {
  
  // Filter history for the last 3 days
  const threeDaysAgo = new Date();
  threeDaysAgo.setDate(threeDaysAgo.getDate() - 3);
  
  const recentDishes = history
    .filter(h => new Date(h.timestamp) > threeDaysAgo)
    .map(h => h.dishName);

  const prompt = `
    Current Inventory: ${JSON.stringify(inventory)}
    
    Dishes Cooked Recently (FORBIDDEN - HISTORY): ${JSON.stringify(recentDishes)}
    
    Dishes Red Flagged (ABSOLUTELY FORBIDDEN - BANNED): ${JSON.stringify(flaggedDishes)}
    
    User Preference: ${preference}
    
    Task: Suggest one unique vegetarian dish based on the above.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            dishName: { type: Type.STRING },
            hinglishDescription: { type: Type.STRING },
            ingredientsUsed: {
              type: Type.ARRAY,
              items: { type: Type.STRING }
            },
            recipeShort: {
              type: Type.ARRAY,
              items: { type: Type.STRING }
            },
            cookingTime: { type: Type.STRING }
          },
          required: ["dishName", "hinglishDescription", "recipeShort", "cookingTime"]
        }
      }
    });

    if (response.text) {
      return JSON.parse(response.text) as GeneratedDish;
    }
    
    throw new Error("No response text generated");

  } catch (error) {
    console.error("Gemini Error:", error);
    // Fallback in case of API error
    return {
      dishName: "Masala Khichdi",
      hinglishDescription: "Arre internet slow hai, toh comfort food hi sahi. Khichdi with lots of ghee is best!",
      ingredientsUsed: ["Rice", "Dal", "Spices", "Ghee"],
      recipeShort: ["Mix dal rice", "Add spices", "Whistle lagao"],
      cookingTime: "20 mins"
    };
  }
};
