var GEMINI_API_KEY = 'YOUR_GEMINI_API_KEY';

var GEMINI_API_URL =
  'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=' +
  GEMINI_API_KEY;

var MAX_TOKENS = 1024;

function buildSystemPrompt(dialect) {
  return 'You are a senior SQL engineer. Write clean, correct, efficient SQL.\n\nRules:\n- Use the ' + dialect + ' dialect exclusively.\n- Write readable SQL: uppercase keywords, clear aliases, 2-space indentation.\n- If a schema is provided, use exact table and column names from it.\n- If no schema, infer reasonable names from the request.\n- Prefer CTEs over deeply nested subqueries.\n- Never use SELECT * — list columns explicitly.\n\nReturn ONLY a valid JSON object with exactly two keys:\n  "sql" — raw SQL string (no markdown fences)\n  "explanation" — 1-3 plain English sentences describing what the query does\n\nNo preamble, no markdown, no extra keys. Must be parseable by JSON.parse().';
}

function buildUserMessage(prompt, schema, dialect) {
  var parts = [];

  if (schema && schema.trim()) {
    parts.push('Schema:\n' + schema.trim());
  }

  parts.push('Request: ' + prompt.trim());
  parts.push('Dialect: ' + dialect);

  return parts.join('\n\n');
}

function parseResponse(raw) {
  var clean = raw
    .replace(/```json\s*/gi, '')
    .replace(/```\s*/g, '')
    .trim();

  var parsed;

  try {
    parsed = JSON.parse(clean);
  } catch (e) {
    return {
      sql: raw.trim(),
      explanation: ''
    };
  }

  if (!parsed.sql) {
    throw new Error('Unexpected response from model. Please try again.');
  }

  return {
    sql: parsed.sql.trim(),
    explanation: (parsed.explanation || '').trim()
  };
}

function generateSQL(prompt, schema, dialect) {
  if (!prompt || !prompt.trim()) {
    throw new Error('Please describe what query you need.');
  }

  var systemPrompt = buildSystemPrompt(dialect);
  var userMessage = buildUserMessage(prompt, schema, dialect);

  return fetch(GEMINI_API_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      contents: [
        {
          role: 'user',
          parts: [
            {
              text:
                systemPrompt +
                '\n\n' +
                userMessage
            }
          ]
        }
      ],
      generationConfig: {
        temperature: 0.2,
        maxOutputTokens: MAX_TOKENS
      }
    })
  })
    .then(function(response) {
      if (!response.ok) {
        return response
          .json()
          .catch(function() {
            return {};
          })
          .then(function(err) {
            throw new Error(
              err.error && err.error.message
                ? err.error.message
                : 'API error ' + response.status
            );
          });
      }

      return response.json();
    })
    .then(function(data) {
      var rawText = '';

      if (
        data.candidates &&
        data.candidates.length > 0 &&
        data.candidates[0].content &&
        data.candidates[0].content.parts &&
        data.candidates[0].content.parts.length > 0
      ) {
        rawText = data.candidates[0].content.parts[0].text;
      }

      return parseResponse(rawText);
    });
}