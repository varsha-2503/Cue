"use client";
import { AnimatePresence, motion } from "framer-motion";
import type { Entry } from "../lib/history";

export default function History({ entries, onPick, onClear }: { entries: Entry[]; onPick: (e: Entry) => void; onClear: () => void }) {
  if (!entries.length) return null;
  return (
    <section aria-label="Recent packs">
      <div className="mb-2 flex items-center justify-between">
        <p className="eyebrow">Recent</p>
        <button type="button" className="ghost" onClick={onClear}>Clear</button>
      </div>
      <ul className="space-y-2">
        <AnimatePresence initial={false}>
          {entries.map((e) => (
            <motion.li key={e.id} layout initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, height: 0 }}>
              <button type="button" onClick={() => onPick(e)} className="card flex min-h-[56px] w-full items-center gap-3 px-4 py-2 text-left text-base font-medium transition hover:border-[var(--ink)]">
                <span aria-hidden>{e.input.kind === "song" ? "♪" : "▶"}</span>
                <span className="truncate">{e.input.topic}</span>
                <span className="hint ml-auto shrink-0">{e.input.vibe}</span>
              </button>
            </motion.li>
          ))}
        </AnimatePresence>
      </ul>
    </section>
  );
}
