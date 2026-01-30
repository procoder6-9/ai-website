const express = require('express');
const axios = require('axios');
const path = require('path');
const app = express();
const PORT = process.env.PORT || 3000;

// Serve the index.html file from the current directory
app.use(express.static(__dirname));

// Proxy route to handle the API request without CORS errors
app.get('/api/ask', async (req, res) => {
    const { prompt, imageurl } = req.query;
    
    if (!prompt) return res.status(400).send("Prompt is required");

    const targetUrl = `https://norch-project.gleeze.com/api/gemini?prompt=${encodeURIComponent(prompt)}&imageurl=${encodeURIComponent(imageurl || '')}`;

    try {
        const response = await axios.get(targetUrl);
        // Send the data back to the frontend
        res.send(response.data);
    } catch (error) {
        console.error("API Error:", error.message);
        res.status(500).send("Failed to fetch from AI API");
    }
});

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
