const express = require("express");

const {
    chatWithAI,
    summarizeNotes,
    generateQuiz
} = require("../controllers/aiControllers");

const router = express.Router();

router.post("/chat", chatWithAI);

router.post("/summarize", summarizeNotes);

router.post("/quiz", generateQuiz);

module.exports = router;