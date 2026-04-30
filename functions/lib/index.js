"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.generateContent = void 0;
const https_1 = require("firebase-functions/v2/https");
const genai_1 = require("@google/genai");
const params_1 = require("firebase-functions/params");
const GEMINI_API_KEY = (0, params_1.defineSecret)("GEMINI_API_KEY");
exports.generateContent = (0, https_1.onCall)({ secrets: [GEMINI_API_KEY] }, async (request) => {
    if (!request.auth) {
        throw new https_1.HttpsError("unauthenticated", "The function must be called while authenticated.");
    }
    const { model, contents } = request.data;
    if (!model || !contents) {
        throw new https_1.HttpsError("invalid-argument", "The function must be called with a model and contents.");
    }
    try {
        const ai = new genai_1.GoogleGenAI({ apiKey: GEMINI_API_KEY.value() });
        const result = await ai.models.generateContent({
            model: model,
            contents: contents,
        });
        return { text: result.text };
    }
    catch (error) {
        console.error("Gemini API Error:", error);
        throw new https_1.HttpsError("internal", "Error generating content from Gemini API.");
    }
});
//# sourceMappingURL=index.js.map