/* eslint-disable @typescript-eslint/no-explicit-any */
import { BANNED } from "./prompts";
import type { Draft } from "./types";

const tag = (h: unknown) =>
  String(h).replace(/^#+/, "").replace(/[^\p{L}\p{N}_]/gu, "");
const tags = (v: unknown): string[] =>
  Array.isArray(v) ? v.map(tag).filter(Boolean) : [];

export type Result = { ok: true; value: Draft } | { ok: false; issues: string[] };

export function validate(raw: any): Result {
  const issues: string[] = [];

  const titles = (Array.isArray(raw?.titles) ? raw.titles : [])
    .map((t: any) => ({
      text: String(t?.text ?? "").replace(/\s+/g, " ").trim(),
      angle: String(t?.angle ?? "").trim(),
    }))
    .filter((t: { text: string }) => t.text);

  if (titles.length !== 5) issues.push("Return exactly 5 titles.");

  const seen = new Set<string>();
  for (const t of titles) {
    const k = t.text.toLowerCase();
    if (t.text.length > 70) issues.push(`Title too long (${t.text.length} chars): "${t.text}". Keep under 70.`);
    if (seen.has(k)) issues.push(`Duplicate title: "${t.text}".`);
    seen.add(k);
    const b = BANNED.find((w) => k.includes(w));
    if (b) issues.push(`Title uses banned cliché "${b}": "${t.text}".`);
  }

  const description = String(raw?.description ?? "").trim();
  const words = description.split(/\s+/).filter(Boolean).length;
  if (words < 80 || words > 240) issues.push(`Description is ${words} words; aim for 110-180.`);
  const bd = BANNED.find((w) => description.toLowerCase().includes(w));
  if (bd) issues.push(`Description uses banned cliché "${bd}".`);

  const h = raw?.hashtags ?? {};
  const hashtags = {
    broad: tags(h.broad).slice(0, 2),
    niche: tags(h.niche).slice(0, 4),
    specific: tags(h.specific).slice(0, 2),
    branded: tags(h.branded).slice(0, 1),
  };
  if (hashtags.broad.length < 1 || hashtags.niche.length < 2 || hashtags.specific.length < 1)
    issues.push("Hashtags need broad, niche and specific tiers.");

  return issues.length
    ? { ok: false, issues }
    : { ok: true, value: { titles, description, hashtags } };
}
