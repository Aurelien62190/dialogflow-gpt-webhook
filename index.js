const express = require('express');
const bodyParser = require('body-parser');
const OpenAI = require("openai");

const app = express();
app.use(bodyParser.json());

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

app.post('/webhook', async (req, res) => {
  const userText = req.body.queryResult.queryText;

  try {
    const completion = await openai.chat.completions.create({
      model: "gpt-4o",
      messages: [
        { role: "system", content: "Tu es un coach d’anglais pour un étudiant BTS. Sois clair, bienveillant et pédagogique." },
        { role: "user", content: userText }
      ]
    });

    const gptReply = completion.choices[0].message.content;
    res.json({ fulfillmentText: gptReply });

  } catch (error) {
    console.error(error);
    res.json({ fulfillmentText: "Erreur GPT : essaie encore." });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Webhook actif sur port ${PORT}`));
