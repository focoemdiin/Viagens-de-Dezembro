import { GoogleGenAI, Type } from "@google/genai";

export const extractScheduleFromImage = async (base64Image: string): Promise<any> => {
  if (!process.env.API_KEY) {
    throw new Error("API Key missing");
  }

  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  const prompt = `
    Analyze this travel flyer image. 
    Extract all travel dates and routes. 
    
    There are usually two main routes (e.g., PA/BH and BH/PA). 
    
    Return a JSON object with a list of trips. 
    For each trip, determine if it is a 'Holiday' trip (dates very close to Christmas 22-25 or New Year 29-01).
    
    Structure:
    {
      "trips": [
        { "date": "DD/MM", "route": "Route Name", "isHoliday": boolean }
      ]
    }
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: {
        parts: [
          {
            inlineData: {
              mimeType: "image/jpeg",
              data: base64Image
            }
          },
          { text: prompt }
        ]
      },
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            trips: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  date: { type: Type.STRING },
                  route: { type: Type.STRING },
                  isHoliday: { type: Type.BOOLEAN }
                }
              }
            }
          }
        }
      }
    });

    const text = response.text;
    if (!text) return null;
    return JSON.parse(text);
  } catch (error) {
    console.error("Error extracting schedule:", error);
    throw error;
  }
};