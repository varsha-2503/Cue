"use client";
import type { Kind } from "../lib/types";

export const VIBES = ["Cinematic", "Dark", "Dreamy", "Energetic", "Nostalgic", "Melancholic"];
const EXAMPLES: Record<Kind, string> = {
  song: "a lo-fi song about missing the last train home",
  film: "a short film about an astronaut who forgets how to go home",
};

interface Props {
  topic: string; setTopic: (v: string) => void;
  kind: Kind; setKind: (k: Kind) => void;
  vibe: string; setVibe: (v: string) => void;
  loading: boolean; onSubmit: () => void;
}

export default function IdeaForm({ topic, setTopic, kind, setKind, vibe, setVibe, loading, onSubmit }: Props) {
  const ready = topic.trim().length >= 3 && !loading;
  return (
    <form className="panel" onSubmit={(e) => { e.preventDefault(); if (ready) onSubmit(); }}>
      <div className="seg" role="group" aria-label="Release type">
        {(["song", "film"] as Kind[]).map((k) => (
          <button key={k} type="button" aria-pressed={kind === k} onClick={() => setKind(k)}>{k === "song" ? "Song" : "Film"}</button>
        ))}
      </div>
      <label htmlFor="topic">What is your {kind} about?</label>
      <textarea id="topic" rows={4} maxLength={300} value={topic} placeholder={`For example, ${EXAMPLES[kind]}`}
        onChange={(e) => setTopic(e.target.value)}
        onKeyDown={(e) => { if ((e.metaKey || e.ctrlKey) && e.key === "Enter" && ready) onSubmit(); }} />
      <div className="row hint">
        <button type="button" className="link" onClick={() => setTopic(EXAMPLES[kind])}>Use an example</button>
        <span>{topic.length}/300</span>
      </div>
      <p className="label">Choose a vibe</p>
      <div className="vibes" role="group" aria-label="Vibe">
        {VIBES.map((v) => <button key={v} type="button" className="chip" aria-pressed={vibe === v} onClick={() => setVibe(v)}>{v}</button>)}
      </div>
      <button className="btn" disabled={!ready}>{loading ? "Writing your pack…" : "Generate ideas"}</button>
      {topic.trim().length < 3 && <p className="hint">Type at least 3 characters to continue.</p>}
    </form>
  );
}
