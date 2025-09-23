export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { idea } = req.body || {};

  if (!idea || !idea.toString().trim()) {
    return res.status(400).json({ error: 'No idea provided' });
  }

  try {
    const resp = await fetch('https://api.deepseek.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${process.env.DEEPSEEK_API_KEY}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        model: 'deepseek-chat',
        messages: [
          { role: 'system', content: 'You are a world-class prompt engineer. Produce highly-detailed, structured prompts optimized for image, video, and text generation. Include style, camera, lighting, composition, negative prompts, and model-specific flags when relevant.' },
          { role: 'user', content: `Create an ultra-realistic prompt for the following idea:\n\n${idea}\n\nProvide 2 variations (concise and expanded) and include model-specific formatting notes for MidJourney and Stable Diffusion.` }
        ],
        max_tokens: 800
      })
    });

    const data = await resp.json();

    // safe extraction
    const prompt = data?.choices?.[0]?.message?.content || JSON.stringify(data);

    return res.status(200).json({ prompt });
  } catch (err) {
    console.error('DeepSeek API error:', err);
    return res.status(500).json({ error: 'Failed to generate prompt' });
  }
}
