export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const { idea } = req.body;

  if (!idea) {
    return res.status(400).json({ error: "No idea provided" });
  }

  try {
    const response = await fetch("https://api.deepseek.com/chat/completions", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${process.env.DEEPSEEK_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "deepseek-chat",
        messages: [
          { role: "system", content: "You are a world-class prompt engineer. Create ultra-realistic, detailed, and structured prompts for AI image, video, or text generation." },
          { role: "user", content: `Convert this idea into a professional, ultra-advanced AI prompt: ${idea}` }
        ],
      }),
    });

    const data = await response.json();

    return res.status(200).json({ prompt: data.choices?.[0]?.message?.content || data });
  } catch (error) {
    console.error("Error calling DeepSeek:", error);
    return res.status(500).json({ error: "Failed to generate prompt" });
  }
}
