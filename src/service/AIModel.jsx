import Groq from 'groq-sdk';

const groq = new Groq({
  apiKey: import.meta.env.VITE_GROQ_API_KEY,
  dangerouslyAllowBrowser: true,
});

export const chatSession = {
  sendMessage: async (prompt) => {
    const completion = await groq.chat.completions.create({
      messages: [
        {
          role: 'system',
          content: 'You are a travel planner. Return valid JSON only. No markdown. No extra text.',
        },
        {
          role: 'user',
          content: prompt,
        },
      ],
      model: 'openai/gpt-oss-120b',
      temperature: 0.7,
      max_tokens: 6000,
      response_format: { type: 'json_object' },
    })

    const text = completion.choices[0]?.message?.content || '{}'
    return {
      response: {
        text: () => text,
      },
    }
  },
}