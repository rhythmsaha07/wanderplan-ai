import Groq from 'groq-sdk';

const groq = new Groq({
  apiKey: import.meta.env.VITE_GROQ_API_KEY,
  dangerouslyAllowBrowser: true,
});

// This matches the same interface the rest of the app uses:
// chatSession.sendMessage(prompt) → returns { response: { text() } }
export const chatSession = {
  sendMessage: async (prompt) => {
    const completion = await groq.chat.completions.create({
      messages: [
        {
          role: 'system',
          content: 'You are a travel planner. Always respond with valid JSON only. No markdown, no explanation, just pure JSON.',
        },
        {
          role: 'user',
          content: prompt,
        },
      ],
      model: 'llama-3.3-70b-versatile',
      temperature: 0.7,
      max_tokens: 8192,
      response_format: { type: 'json_object' },
    });

    const text = completion.choices[0]?.message?.content || '{}';

    // Return same shape the app expects: result.response.text()
    return {
      response: {
        text: () => text,
      },
    };
  },
};