"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import CopyButton from "./CopyButton";
import type { GenOutput, Kind } from "../lib/types";

interface Props { out: GenOutput; kind: Kind; regenKey: string | null; onRegen: (key: string) => void }
const TABS = ["Titles", "Description", "Hashtags"] as const;

export default function Results({ out, kind, regenKey, onRegen }: Props) {
  const [tab, setTab] = useState<(typeof TABS)[number]>("Titles");
  const [pick, setPick] = useState(0);
  const h = out.hashtags;
  const tags = [...h.specific, ...h.niche, ...h.broad, ...h.branded].map((t) => "#" + t);
  const titles = out.titles.map((t) => t.text).join("\n");
  const all = `TITLES\n${titles}\n\nDESCRIPTION\n${out.description}\n\nHASHTAGS\n${tags.join(" ")}`;
  const redo = (key: string, label: string) => (
    <button type="button" className="ghost" disabled={!!regenKey} onClick={() => onRegen(key)}>{regenKey === key ? "Rewriting…" : label}</button>
  );

  return (
    <section aria-label="Results">
      <div className="row">
        <h2 className="display text-3xl">Your release pack</h2>
        <CopyButton text={all} label="Copy everything" className="btn" />
      </div>
      {out.source === "fallback" && <p className="note">The AI service was unavailable, so these come from built-in templates.</p>}

      <div className="yt card">
        <div className="thumb"><span className={kind === "song" ? "art vinyl" : "art reel"} aria-hidden /></div>
        <div>
          <p className="yt-title">{(out.titles[pick] ?? out.titles[0])?.text}</p>
          <p className="hint">Your channel. This is a preview of your chosen title.</p>
        </div>
      </div>

      <div className="tabs" role="group" aria-label="Sections">
        {TABS.map((t) => (
          <button key={t} type="button" aria-pressed={tab === t} onClick={() => setTab(t)}>
            {t}{tab === t && <motion.span layoutId="underline" className="underline-bar" />}
          </button>
        ))}
      </div>

      <motion.div key={tab} initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }}>
        {tab === "Titles" && out.titles.map((t, i) => (
          <article key={t.text} className={`item ${pick === i ? "on" : ""}`}>
            <p className="yt-title">{t.text}</p>
            <p className="hint">{t.angle && `${t.angle}. `}{t.text.length} characters, {t.text.length <= 60 ? "fits on mobile" : "may be cut off"}</p>
            <div className="actions">
              <button type="button" className="ghost" aria-pressed={pick === i} onClick={() => setPick(i)}>Preview</button>
              {redo("t" + i, "Rewrite")}
              <CopyButton text={t.text} />
            </div>
          </article>
        ))}
        {tab === "Description" && (
          <article className="item">
            <p className="whitespace-pre-wrap">{out.description}</p>
            <div className="actions">{redo("desc", "Rewrite")}<CopyButton text={out.description} /></div>
          </article>
        )}
        {tab === "Hashtags" && (
          <article className="item">
            <p className="hint">Select a hashtag to copy it.</p>
            <div className="vibes">{tags.map((t) => <CopyButton key={t} text={t} label={t} className="chip" />)}</div>
            <div className="actions">{redo("tags", "Rewrite all")}<CopyButton text={tags.join(" ")} label="Copy all" /></div>
          </article>
        )}
      </motion.div>
      <p className="mt-5"><a className="link" href="/checklist">Next step: open the release checklist</a></p>
    </section>
  );
}
