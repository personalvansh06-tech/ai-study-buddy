const generateAIResponse = require("../services/geminiServices");

const handleAIError = (res, error, fallbackMessage) => {
    const status = Number(error.status || error.code);
    const isTemporary = [429, 500, 502, 503, 504].includes(status);

    console.error(`Gemini request failed${status ? ` (${status})` : ""}:`, error.message);

    return res.status(isTemporary ? 503 : 500).json({
        success: false,
        message: isTemporary
            ? "The AI service is busy right now. Please try again shortly."
            : fallbackMessage,
        retryable: isTemporary
    });
};

// AI CHAT
const chatWithAI = async (req, res) => {

    try {

        const { prompt } = req.body;

        if (!prompt || !prompt.trim()) {
            return res.status(400).json({
                message: "Prompt is required"
            });
        }

        const response = await generateAIResponse(
            `You are a helpful study assistant.
             Explain concepts in simple language.
             Student question: ${prompt}`
        );

        res.status(200).json({
            success: true,
            response
        });

    } catch (error) {
        handleAIError(res, error, "AI response could not be generated");
    }

};


// SUMMARIZE NOTES
const summarizeNotes = async (req, res) => {

    try {

        const { content } = req.body;

        if (!content || !content.trim()) {
            return res.status(400).json({
                message: "Note content is required"
            });
        }

        const response = await generateAIResponse(
            `Summarize the following study notes.
             Use simple language and bullet points.

             Notes:
             ${content}`
        );

        res.status(200).json({
            success: true,
            summary: response
        });

    } catch (error) {
        handleAIError(res, error, "Summary generation failed");
    }

};


// GENERATE MCQS
const generateQuiz = async (req, res) => {

    try {

        const { topic } = req.body;

        if (!topic || !topic.trim()) {
            return res.status(400).json({
                message: "Topic is required"
            });
        }

        const response = await generateAIResponse(
            `Create 5 multiple-choice questions about ${topic}.

            For each question provide:
            1. Question
            2. Four options
            3. Correct answer
            4. Short explanation

            Keep questions suitable for students.`
        );

        res.status(200).json({
            success: true,
            quiz: response
        });

    } catch (error) {
        handleAIError(res, error, "Quiz generation failed");
    }

};


module.exports = {
    chatWithAI,
    summarizeNotes,
    generateQuiz
};