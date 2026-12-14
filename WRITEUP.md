# Form answers (edit so every line is true for you)

**Which one did you build?** Idea machine

**How did you build it, and what UI/UX choices did you make?**
I built a Next.js app where one API route runs a two-stage pipeline: first it finds three distinct angles for the release, then it writes five titles, a description and tiered hashtags from them. A validator rejects clichés, duplicates and over-long titles and retries once, and if the AI provider fails it falls back to a local template engine, so the app never dead-ends.
For the UI I kept one screen and one flow: topic, song or film, a vibe chip, generate. Results are scannable cards with a title-length meter, the description's first two lines highlighted (the part viewers see before "Show more"), and hashtags grouped by reach with the top three marked.
Everything is one tap to copy, any single section can be regenerated, and recent packs are kept locally. The look is dark and cinematic with a single accent colour, and it is designed mobile-first with large tap targets and reduced-motion support.

**Tools used:** Claude (architecture, prompt design, code), Groq (gpt-oss-120b), Next.js, Tailwind CSS, Framer Motion, Vercel. <add v0 / 21st.dev / Cursor only if you used them>

**What I'd add next:** a click-appeal score with a "why this works" note per title, thumbnail text suggestions, export formats for YouTube Shorts and Instagram, and a lighter endpoint so regenerating one item is faster.
