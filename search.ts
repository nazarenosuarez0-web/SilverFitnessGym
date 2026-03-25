import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

async function run() {
    try {
        const response = await ai.models.generateContent({
            model: "gemini-3.1-pro-preview",
            contents: "Busca información sobre 'Silver Fitness Gym' en Av. Córdoba 1342, Buenos Aires. ¿Cuáles son los colores de su logo/marca institucional según sus redes sociales o web? ¿Cuáles son sus precios actuales de membresía o planes?",
            config: {
                tools: [{ googleSearch: {} }],
            }
        });
        console.log(response.text);
    } catch (e) {
        console.error(e);
    }
}

run();
