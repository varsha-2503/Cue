/* eslint-disable @typescript-eslint/no-explicit-any */
import { callLLM } from "./providers";
import { anglePrompt, writePrompt } from "./prompts";
import { validate } from "./validate";
import { fallback } from "./fallback";
import type { Angle, GenInput, GenOutput } from "./types";

async function findAngles(input: GenInput): Promise<Angle[]> {
  const p = anglePrompt(input);
  const raw = await callLLM(p.system, p.user);
  const angles: Angle[] = (Array.isArray(raw?.angles) ? raw.angles : [])
    .filter((a: any) => a?.name && a?.hook)
    .slice(0, 3);
  if (angles.length < 3) throw new Error("not enough angles");
  return angles;
}

// Stage 1: angles -> Stage 2: write -> validate -> retry once with the issues -> fallback.
export async function generate(input: GenInput): Promise<GenOutput> {
  try {
    const angles = await findAngles(input);
    let issues: string[] = [];
    for (let attempt = 0; attempt < 2; attempt++) {
      const p = writePrompt(input, angles, issues);
      const result = validate(await callLLM(p.system, p.user));
      if (result.ok) return { ...result.value, source: "ai", angles };
      issues = result.issues;
    }
  } catch (e) {
    console.error("pipeline failed:", (e as Error).message);
  }
  return fallback(input);
}
