import express from "express";
import ai from "../config/gemini.js";

const router = express.Router();

router.get("/test", (req, res) => {
    res.send("AI Route Working Successfully");
});

router.post("/summarize", async (req, res) => {
    try {
        const { task } = req.body;
        if (!task?.trim()) {
            return res.status(400).json({
                message: "Please fill in the task field"
            });
        }
        const response = await ai.models.generateContent({
            model: "gemini-3.5-flash-lite",
            contents: `Summarize this task in 2 sentences: ${task}`
        });

        res.json({
            summary: response.text
        });
    } catch (error) {
        console.error("Gemini Error:", error);
        res.status(500).json({
            message: "AI summarization failed",
            error: error.message
        });
    }
});

export default router;