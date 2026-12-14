import type { GenInput, GenOutput } from "./types";

export interface Entry { id: string; at: number; input: GenInput; out: GenOutput }

const KEY = "lunar-history-v1";
const MAX = 6;

export function loadHistory(): Entry[] {
  try {
    const v = JSON.parse(localStorage.getItem(KEY) || "[]");
    return Array.isArray(v) ? v : [];
  } catch { return []; }
}

export function saveHistory(list: Entry[]) {
  try { localStorage.setItem(KEY, JSON.stringify(list.slice(0, MAX))); } catch { /* storage unavailable */ }
}
