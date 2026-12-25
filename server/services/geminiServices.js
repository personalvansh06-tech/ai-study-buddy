const { GoogleGenAI } = require("@google/genai");

const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY
});

const RETRYABLE_STATUSES = new Set([429, 500, 502, 503, 504]);
const MAX_ATTEMPTS = 3;

const generateAIResponse = async (prompt) => {
    for (let attempt = 0; attempt < MAX_ATTEMPTS; attempt += 1) {
        try {
            const response = await ai.models.generateContent({
                model: process.env.GEMINI_MODEL || "gemini-3.8-flash",
                contents: prompt
            });

            return response.text;
        } catch (error) {
            const status = Number(error.status || error.code);
            const isFinalAttempt = attempt === MAX_ATTEMPTS - 1;

            if (!RETRYABLE_STATUSES.has(status) || isFinalAttempt) {
                throw error;
            }

            const delay = 750 * (2 ** attempt);
            console.warn(`Gemini returned ${status}; retrying in ${delay}ms.`);
            await new Promise((resolve) => setTimeout(resolve, delay));
        }
    }

    throw new Error("Gemini response could not be generated");

};

module.exports = generateAIResponse;