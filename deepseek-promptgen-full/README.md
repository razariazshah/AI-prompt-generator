# DeepSeek Prompt Generator (Full Starter)

This is a ready-to-run Next.js starter project (TailwindCSS) that connects to DeepSeek API
to generate ultra-realistic prompts from simple user ideas.

## Setup (local or Codespaces)

1. Extract ZIP.
2. Open the folder in Codespaces or locally.
3. Create a `.env.local` file in the project root with:
   ```
   DEEPSEEK_API_KEY=sk-your-real-key-here
   ```
   (replace with your actual DeepSeek API key)
4. Install dependencies:
   ```
   npm install
   ```
5. Run the dev server:
   ```
   npm run dev
   ```
6. Open http://localhost:3000 (or use Codespaces preview)

## Notes
- Do NOT commit `.env.local` to GitHub.
- If you deploy to Vercel, add `DEEPSEEK_API_KEY` in Vercel Environment Variables.
