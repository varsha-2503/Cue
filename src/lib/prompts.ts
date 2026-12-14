import type { Angle, GenInput } from "./types";

export const BANNED = [
  "unleash", "ultimate", "epic", "game-changer", "game changer", "delve",
  "dive into", "journey into", "testament", "tapestry", "like never before",
  "you won't believe", "must-watch", "must watch", "mind-blowing",
];

const who = (i: GenInput) =>
  `Type: ${i.kind === "song" ? "song / music video" : "short film"}\nVibe: ${i.vibe}\nTopic: ${i.topic}`;

// Stage 1: find three genuinely different angles before writing anything.
export function anglePrompt(i: GenInput) {
  return {
    system:
      "You are a YouTube packaging strategist for an AI film and music studio. " +
      "Find 3 distinct angles for presenting this release. Angles must differ in what the viewer feels or wants: " +
      "e.g. emotional promise, curiosity gap, a specific vivid detail, or the 'made with AI' story. " +
      'Reply JSON only: {"angles":[{"name":"2-3 words","hook":"one sentence: why a stranger would click"}]}',
    user: who(i),
  };
}

// Stage 2: write the package per angle, with hard rules the validator also enforces.
export function writePrompt(i: GenInput, angles: Angle[], issues: string[]) {
  const fix = issues.length
    ? `\n\nYour previous attempt failed these checks, so fix them:\n- ${issues.join("\n- ")}`
    : "";
  return {
    system:
      "You write YouTube metadata for an AI film and music studio. Be specific, human and distinctive, never generic.\n\n" +
      "TITLES: exactly 5. Each uses a different formula (curiosity gap, emotional promise, specific detail, question, behind-the-scenes/AI-made story). " +
      "Front-load the main keyword. Aim for 60 characters, never above 70. " +
      `Never use these words: ${BANNED.join(", ")}. Do not invent artist names, view counts or awards.\n\n` +
      "DESCRIPTION: 110-180 words, plain text. Line 1 is the hook with the primary keyword, line 2 adds the promise (these two lines show before 'Show more', so make them count). " +
      "Then 2-3 natural sentences of context, a short credits block with [placeholders], and a one-line call to subscribe. No keyword stuffing.\n\n" +
      "HASHTAGS (no # symbol, no spaces, CamelCase for phrases), tiered by reach: " +
      "broad: 2 (big category tags), niche: 4 (genre, mood, AI-music or AI-film community), specific: 2 (about this exact release), branded: 1 (a studio-style tag). " +
      "Order each tier by importance.\n\n" +
      'Reply JSON only: {"titles":[{"text":"","angle":"angle name used"}],"description":"","hashtags":{"broad":[],"niche":[],"specific":[],"branded":[]}}',
    user:
      `${who(i)}\n\nAngles to draw from:\n` +
      angles.map((a, n) => `${n + 1}. ${a.name}: ${a.hook}`).join("\n") +
      fix,
  };
}
