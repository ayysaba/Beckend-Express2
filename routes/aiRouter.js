const express = require('express');
const { GoogleGenAI } = require('@google/genai');

const router = express.Router();

// POST /api/ai/generate - Gemini AI-ს საშუალებით ტექსტის/აღწერის გენერირება
router.post('/generate', async (req, res) => {
  try {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey || apiKey === 'your_gemini_api_key_here') {
      return res.status(503).json({
        error: 'GEMINI_API_KEY არ არის მითითებული .env ფაილში (https://aistudio.google.com/)'
      });
    }

    const { prompt } = req.body;
    if (!prompt || !String(prompt).trim()) {
      return res.status(400).json({ error: 'ტექსტი (prompt) სავალდებულოა' });
    }

    const ai = new GoogleGenAI({ apiKey });
    const model = process.env.GEMINI_MODEL || 'gemini-2.5-flash';

    const response = await ai.models.generateContent({
      model,
      contents: `დააგენერირე მოკლე, 1-2 წინადადებიანი პროფესიონალური აღწერა შემდეგი თემისთვის/პოზიციისთვის (იმავე ენაზე, რა ენაზეც მოთხოვნაა): "${String(prompt).trim()}"`
    });

    const text = response.text ? response.text.trim() : '';
    if (!text) {
      return res.status(502).json({ error: 'Gemini-მ ცარიელი პასუხი დააბრუნა' });
    }

    res.json({
      message: 'აღწერა წარმატებით დაგენერირდა',
      text
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
