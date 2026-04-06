import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

async function run() {
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: "What is the address, phone number, website, and opening hours for 'Levels Derm Clinic l ليفلز ديرم كلينك' located at 24.4627101, 39.6527422 in Saudi Arabia? Please return it as JSON.",
    config: {
      tools: [{ googleMaps: {} }],
      toolConfig: {
        retrievalConfig: {
          latLng: {
            latitude: 24.4627101,
            longitude: 39.6527422
          }
        }
      }
    }
  });
  console.log(response.text);
}

run().catch(console.error);
