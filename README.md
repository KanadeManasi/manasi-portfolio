# Manasi Kanade – Portfolio (Next.js, EN/DE, AI twin)

1. `npm install`
2. `cp .env.example .env.local` and set `LLM_API_KEY` (free key from console.groq.com, or any OpenAI-compatible provider)
3. `npm run dev` → http://localhost:3000

- All text (EN + DE) and the chatbot's knowledge: `data/content.ts`
- Colors and layout: `app/globals.css`
- CVs for download: `public/cv-en.pdf`, `public/lebenslauf-de.pdf`
- Deploy: push to GitHub, import in Vercel, add `LLM_API_KEY` as an environment variable.
