"use client";
import { useEffect, useState } from "react";
import Link from "next/link";

const GROUPS = [
  ["Before release", ["Make a thumbnail that reads on a phone", "Write your title and description", "Add captions or lyrics", "Schedule the premiere"]],
  ["Release day", ["Pin a comment with your links", "Post a short teaser clip", "Reply to early comments"]],
  ["The week after", ["Check which title and thumbnail got clicks", "Add the video to a playlist", "Share a behind-the-scenes clip"]],
] as const;
const TOTAL = GROUPS.reduce((n, g) => n + g[1].length, 0);
const KEY = "cue-checklist";

export default function Checklist() {
  const [done, setDone] = useState<string[]>([]);
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    try { const v = JSON.parse(localStorage.getItem(KEY) || "[]"); if (Array.isArray(v)) setDone(v); } catch {}
  }, []);
  function save(next: string[]) {
    setDone(next);
    try { localStorage.setItem(KEY, JSON.stringify(next)); } catch {}
  }
  return (
    <main className="wrap narrow">
      <h1 className="display text-4xl">Release checklist</h1>
      <p className="mt-2">{done.length} of {TOTAL} done</p>
      <progress value={done.length} max={TOTAL} aria-label="Checklist progress" />
      {GROUPS.map(([name, items]) => (
        <section key={name} className="card p-5 mt-5">
          <h2 className="display text-2xl mb-2">{name}</h2>
          {items.map((t) => (
            <label key={t} className="check">
              <input type="checkbox" checked={done.includes(t)} onChange={() => save(done.includes(t) ? done.filter((d) => d !== t) : [...done, t])} />
              <span>{t}</span>
            </label>
          ))}
        </section>
      ))}
      <div className="mt-6 flex flex-wrap gap-3">
        <Link href="/studio" className="btn">Open the studio</Link>
        <button type="button" className="ghost" onClick={() => save([])}>Reset checklist</button>
      </div>
    </main>
  );
}
