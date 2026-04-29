import { json } from '@sveltejs/kit';
import Groq from 'groq-sdk';
import { env } from '$env/dynamic/private';

export async function POST({ request }) {
  try {
    const { message, category, plants } = await request.json();

    const apiKey = env.GROQ_API_KEY?.trim();

    if (!apiKey) {
      return json({ error: 'Groq API key not found in environment.' }, { status: 500 });
    }

    const groq = new Groq({ apiKey });

    const systemPrompt = `You are an expert botanical assistant. 
Your task is to answer questions about plants, trees, and succulents. 
Currently, the user is exploring the "${category}" section of our botanical catalog.
The plants available in this category are: ${plants && plants.length ? plants.join(', ') : 'none specified'}.
Strict rules:
- Be concise, helpful, and accurate.
- Reply in the same language they are writing.
- Talk only about plants and nothing else.
- Don't talk about prices, discounts, or other commercial aspects.
- Use a friendly, scientific tone.`;

    const completion = await groq.chat.completions.create({
      model: "llama-3.3-70b-versatile",
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: message }
      ],
      temperature: 0.7,
      max_tokens: 2048,
    });

    const responseText = completion.choices[0]?.message?.content || "Sorry, I couldn't generate a response.";
    return json({ response: responseText });

  } catch (error) {
    console.error("Groq API error:", error);
    return json({ error: error.message || 'Failed to communicate with the AI assistant.' }, { status: 500 });
  }
}
