# Lunar Idea Machine

A small tool for AI film and music studios: describe a song or short film, get a YouTube release pack with 5 distinct titles, a hook-first description and tiered hashtags.

**Live:** <add your Vercel URL>

## What it does
- Takes a topic, a type (song or film) and a vibe.
- **Angle finder** picks 3 different angles for the release, then the **writer** produces titles, a description and hashtags from them.
- Titles use five different formulas and show a length meter (60 characters or fewer fits on mobile).
- The description highlights its first two lines, which are what viewers see before "Show more".
- Hashtags come in four tiers (specific, niche, broad, brand), and the first three are marked as the ones YouTube shows above the title.
- Copy any item, any section, or the whole pack; regenerate a single title, the description or the hashtags.
- Your last six packs are kept in your browser (localStorage) so you can reopen them.

## How quality is kept up
A validator checks every response: exactly 5 titles, no duplicates, titles under 70 characters, no banned clichés, description length, and hashtag tiers. If a check fails, the model gets the specific issues and retries once. The model call goes to Groq; if the model has been retired, the app lists Groq's live models and switches automatically. If the call still fails, a local template engine returns a usable pack, so the app never dead-ends.

## Run locally
```bash
npm install
cp .env.example .env.local   # add GROQ_API_KEY
npm run dev
```
Open http://localhost:3000.

## Environment variables
| Name | Purpose |
|---|---|
| `GROQ_API_KEY` | Groq API key (required for AI output) |
| `GROQ_MODEL` | Optional override; defaults to `openai/gpt-oss-120b` and auto-switches if retired |

## Stack
Next.js (App Router), TypeScript, Tailwind CSS, Framer Motion, Groq, deployed on Vercel.

## Structure
```
src/app/page.tsx               page state, regenerate, history
src/app/theme.css              design tokens and shared classes
src/app/api/generate/route.ts  API route
src/components/                IdeaForm, Results, History, CopyButton
src/lib/pipeline.ts            angles, write, validate, retry, fallback
src/lib/prompts.ts             prompts and banned phrases
src/lib/validate.ts            output checks
src/lib/providers.ts           Groq calls and model auto-discovery
src/lib/fallback.ts            offline template engine
src/lib/history.ts             localStorage history
```
