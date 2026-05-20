const express = require("express");
const path = require("path");

const app = express();
const PORT = 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

let posts = [];
let users = [];

// Simple login/register
app.post("/login", (req, res) => {
    const { username } = req.body;

    if (!username) {
        return res.status(400).json({ error: "Username is required" });
    }

    if (!users.includes(username)) {
        users.push(username);
    }

    res.json({ status: "ok", username });
});

// Sentiment function
function getSentiment(text) {
    const positiveWords = ["good", "great", "awesome", "happy"];
    const negativeWords = ["bad", "sad", "angry", "terrible"];

    let score = 0;
    const lowerText = text.toLowerCase();

    positiveWords.forEach(word => {
        if (lowerText.includes(word)) score++;
    });

    negativeWords.forEach(word => {
        if (lowerText.includes(word)) score--;
    });

    if (score > 0) return "positive";
    if (score < 0) return "negative";
    return "neutral";
}

// Add post
app.post("/post", (req, res) => {
    const { text, username } = req.body;

    if (!text || !username) {
        return res.status(400).json({ error: "Text and username are required" });
    }

    const sentiment = getSentiment(text);

    const newPost = {
        id: Date.now(),
        username,
        text,
        sentiment
    };

    posts.push(newPost);

    res.json({ status: "ok", post: newPost });
});

// Get all posts
app.get("/posts", (req, res) => {
    res.json(posts);
});

// AI summary placeholder
app.get("/summary", (req, res) => {
    if (posts.length === 0) {
        return res.json({ summary: "No posts yet." });
    }

    const allText = posts.map(post => post.text).join(" ");
    const shortText = allText.substring(0, 100);

    const summary = `There are ${posts.length} posts.

Summary: ${shortText}...`;

    res.json({ summary });
});

app.listen(PORT, () => {
    console.log(`TeamBoard running at http://localhost:${PORT}`);
});