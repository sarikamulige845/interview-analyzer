const express = require('express');
const axios = require('axios');
const cors = require('cors');

const app = express();
app.use(express.json());
app.use(cors());

const OLLAMA_URL = 'http://localhost:11434/api/chat';
const MODEL = 'tinyllama';
const MAX_TRANSCRIPT_LENGTH = 8000;

async function askTinyLlama(question) {
  const response = await axios.post(
    OLLAMA_URL,
    {
      model: MODEL,
      stream: false,
      options: { temperature: 0.1, repeat_penalty: 1.8, num_predict: 80 },
      messages: [{ role: 'user', content: question }],
    },
    { timeout: 60000 }
  );
  return response.data?.message?.content?.trim() || '';
}

function sanitizeTranscript(t) {
  return t
    .replace(/\n+/g, ' ')
    .replace(/["]/g, "'")
    .trim()
    .slice(0, MAX_TRANSCRIPT_LENGTH);
}

app.get('/test', (req, res) => res.json({ ok: true }));

app.post('/analyze', async (req, res) => {
  const raw = req.body.transcript;
  if (!raw) return res.status(400).json({ error: 'Transcript required' });
  if (raw.length > MAX_TRANSCRIPT_LENGTH)
    return res.status(400).json({ error: 'Transcript too long (max 8000 chars)' });

  const t = sanitizeTranscript(raw);

  const prompts = {
    evidence: 'Interview transcript: ' + t + ' Copy one direct quote from the candidate. Just the quote, nothing else.',
    behavior: 'Interview transcript: ' + t + ' Was the candidate response positive, negative, or neutral? One sentence only.',
    score: 'Interview transcript: ' + t + ' Rate the candidate out of 10. Reply with only a number like: 7/10',
    missingSkills: 'Interview transcript: ' + t + ' What skills or info are missing from the candidate answer? List exactly 3, comma-separated.',
    questions: 'Interview transcript: ' + t + ' Write 3 short follow-up interview questions. Number them 1. 2. 3.',
  };

  try {
    const results = {};
    for (const [key, prompt] of Object.entries(prompts)) {
      results[key] = await askTinyLlama(prompt);
    }

    const clean = (str) =>
      str.replace(/```/g, '').replace(/^\s*[-*]\s*/gm, '').trim();

    const scoreMatch = results.score.match(/\d+\s*\/\s*10/);

    res.json({
      analysis: {
        evidence: clean(results.evidence),
        behavior: clean(results.behavior),
        score: scoreMatch ? scoreMatch[0] : results.score,
        missingSkills: clean(results.missingSkills),
        questions: clean(results.questions),
      },
    });
  } catch (err) {
    if (err.code === 'ECONNREFUSED')
      return res.status(503).json({ error: 'Ollama is not running on port 11434' });
    if (err.code === 'ECONNABORTED')
      return res.status(504).json({ error: 'Ollama timed out' });

    console.error('Ollama error:', err.message);
    res.status(500).json({ error: 'Ollama failed', details: err.message });
  }
});

app.listen(5000, () => console.log('Server running on port 5000'));
