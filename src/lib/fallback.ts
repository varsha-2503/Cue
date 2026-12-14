import type { GenInput, GenOutput } from "./types";

const fit = (s: string) => (s.length > 70 ? s.slice(0, 67).trimEnd() + "…" : s);
const shorten = (s: string, n: number) => {
  if (s.length <= n) return s;
  const cut = s.slice(0, n), sp = cut.lastIndexOf(" ");
  return cut.slice(0, sp > 12 ? sp : n).replace(/[,.:;\s]+$/, "") + "…";
};
const camel = (s: string) =>
  s.split(/\s+/).filter(Boolean).slice(0, 3)
    .map((w) => w.replace(/[^\p{L}\p{N}]/gu, ""))
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1)).join("");

// Deterministic template engine, used only when every AI provider fails.
export function fallback({ topic, kind, vibe }: GenInput): GenOutput {
  const t = topic.trim().replace(/\s+/g, " ");
  const stripped = t.replace(/^(an?|the)\s+(\S+\s+)?(song|film|short film|music video)\s+(about|on|of)\s+/i, "");
  const core = shorten(stripped.length >= 3 ? stripped : t, 34);
  const cap = core.charAt(0).toUpperCase() + core.slice(1);
  const v = vibe.toLowerCase();
  const noun = kind === "song" ? "song" : "short film";
  const official = kind === "song" ? "Official Audio" : "Official Short Film";

  const titles = [
    [`${cap} (${official})`, "Direct"],
    [`The story behind "${cap}", made with AI`, "Behind the scenes"],
    [`I made a ${v} ${noun} about ${core}`, "Personal"],
    [`Can AI capture ${core}? Watch this ${noun}`, "Curiosity"],
    [`${cap}: a ${v} ${noun}`, "Descriptive"],
  ].map(([text, angle]) => ({ text: fit(text), angle }));

  const description =
    `${cap}: a ${v} ${noun} made with AI.\n` +
    `Press play and see how far AI-made ${kind === "song" ? "music" : "film"} has come.\n\n` +
    `This ${noun} explores ${t} with a ${v} feel, built end to end in our studio.\n\n` +
    `Credits\nConcept: [name]\nVisuals: [tools]\n${kind === "song" ? "Music" : "Score"}: [name]\n\n` +
    `Subscribe for more AI ${kind === "song" ? "music" : "films"}.`;

  const slug = camel(t);
  return {
    titles,
    description,
    hashtags: {
      broad: [kind === "song" ? "NewMusic" : "ShortFilm", "AI"],
      niche: [kind === "song" ? "AIMusic" : "AIFilm", `${camel(vibe)}Vibes`, "GenerativeAI", "AIArt"],
      specific: slug ? [slug] : [],
      branded: ["MadeWithAI"],
    },
    source: "fallback",
  };
}
