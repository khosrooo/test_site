
import { GoogleGenAI, Type } from "@google/genai";

const API_KEY = process.env.API_KEY || "";

export const getAIRecommendation = async (userPreference: string) => {
  if (!API_KEY) return null;

  const ai = new GoogleGenAI({ apiKey: API_KEY });
  
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `یک نام خلاقانه برای غذا و یک توضیحات ۵ کلمه‌ای بر اساس این تم پیشنهاد بده: ${userPreference}. همچنین یک قیمت پیشنهادی بین ۲۵۰,۰۰۰ تا ۹۰۰,۰۰۰ تومان بده. خروجی حتما فارسی باشد.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            name: { type: Type.STRING },
            description: { type: Type.STRING },
            price: { type: Type.NUMBER }
          },
          required: ["name", "description", "price"]
        }
      }
    });

    return JSON.parse(response.text || "{}");
  } catch (error) {
    console.error("AI Recommendation failed", error);
    return null;
  }
};
