const express = require('express');
const bodyParser = require('body-parser');
const { Configuration, OpenAIApi } = require('openai');

const app = express();
app.use(bodyParser.json());

const configuration = new Configuration({
  apiKey: process.env.OPENAI_API_KEY,
});
const openai = new OpenAIApi(configuration);

app.post('/webhook', async (req, res) => {
  const userText = req.body.queryResult.queryText;

  try {
    const completion = await openai.createChatCompletion({
      model: "gpt-4o",
      messages: [
        { role: "system", content: "Tu es un coach d’anglais pour un étudiant BTS. Sois clair, bienveillant et pédagogique." },
        { role: "user", content: userText }
      ]
    });

    const gptReply = completion.data.choices[0].message.content;
    res.json({ fulfillmentText: gptReply });

  } catch (error) {
    console.error(error);
    res.json({ fulfillmentText: "Erreur GPT : essaie encore." });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Webhook actif sur port ${PORT}`));
