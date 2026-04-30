import { onCall, HttpsError } from "firebase-functions/v2/https";
import { GoogleGenAI } from "@google/genai";
import { defineSecret } from "firebase-functions/params";

const GEMINI_API_KEY = defineSecret("GEMINI_API_KEY");

export const generateContent = onCall({ secrets: [GEMINI_API_KEY] }, async (request) => {
  // Check if user is authenticated
  if (!request.auth) {
    throw new HttpsError("unauthenticated", "The function must be called while authenticated.");
  }

  const { model, contents } = request.data;

  if (!model || !contents) {
    throw new HttpsError("invalid-argument", "The function must be called with a model and contents.");
  }

  try {
    const ai = new GoogleGenAI({ apiKey: GEMINI_API_KEY.value() });
    
    const result = await ai.models.generateContent({
      model: model,
      contents: contents,
    });

    return { text: result.text };
  } catch (error: any) {
    console.error("Gemini API Error:", error);
    throw new HttpsError("internal", "Error generating content from Gemini API.");
  }
});
