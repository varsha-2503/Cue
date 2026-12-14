"use client";
import { useEffect, useRef, useState } from "react";
import IdeaForm, { VIBES } from "../../components/IdeaForm";
import Results from "../../components/Results";
import History from "../../components/History";
import { loadHistory, saveHistory, type Entry } from "../../lib/history";
import type { GenOutput, Kind } from "../../lib/types";

async function callApi(body: object): Promise<GenOutput> {
  const r = await fetch("/api/generate", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
  const d = await r.json();
  if (!r.ok) throw new Error(d.error || "Something went wrong. Please try again.");
  return d;
}

export default function Home() {
  const [topic, setTopic] = useState("");
  const [kind, setKind] = useState<Kind>("song");
  const [vibe, setVibe] = useState(VIBES[0]);
  const [loading, setLoading] = useState(false);
  const [regenKey, setRegenKey] = useState<string | null>(null);
  const [error, setError] = useState("");
  const [out, setOut] = useState<GenOutput | null>(null);
  const [history, setHistory] = useState<Entry[]>([]);
  const [outKind, setOutKind] = useState<Kind>("song");
  const lastInput = useRef({ topic, kind, vibe });
  const resultsRef = useRef<HTMLDivElement>(null);

  // Hydrate from localStorage after mount (it does not exist during server render).
  // eslint-disable-next-line react-hooks/set-state-in-effect
  useEffect(() => setHistory(loadHistory()), []);

  // Prefill from the example sleeves on the home page.
  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    const t = q.get("topic");
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (t) { setTopic(t.slice(0, 300)); setKind(q.get("kind") === "film" ? "film" : "song"); }
  }, []);

  function remember(input: typeof lastInput.current, result: GenOutput) {
    const entry: Entry = { id: String(Date.now()), at: Date.now(), input, out: result };
    const next = [entry, ...history.filter((h) => h.input.topic !== input.topic)].slice(0, 6);
    setHistory(next); saveHistory(next);
  }

  async function generate() {
    setLoading(true); setError(""); setOut(null);
    lastInput.current = { topic, kind, vibe };
    try {
      const result = await callApi(lastInput.current);
      setOutKind(lastInput.current.kind); setOut(result); remember(lastInput.current, result);
    } catch (e) { setError((e as Error).message); }
    finally { setLoading(false); }
  }

  // Regenerate one section: re-run the pipeline and swap in just that part.
  async function regen(key: string) {
    setRegenKey(key); setError("");
    try {
      const d = await callApi(lastInput.current);
      setOut((prev) => {
        if (!prev) return d;
        if (key === "desc") return { ...prev, description: d.description };
        if (key === "tags") return { ...prev, hashtags: d.hashtags };
        const i = Number(key.slice(1));
        const fresh = d.titles.find((t) => !prev.titles.some((p) => p.text.toLowerCase() === t.text.toLowerCase()));
        return { ...prev, titles: prev.titles.map((t, n) => (n === i && fresh ? fresh : t)) };
      });
    } catch (e) { setError((e as Error).message); }
    finally { setRegenKey(null); }
  }

  function pick(e: Entry) {
    setTopic(e.input.topic); setKind(e.input.kind); setVibe(e.input.vibe);
    lastInput.current = e.input; setOutKind(e.input.kind); setError(""); setOut(e.out);
  }

  useEffect(() => { if (out && !regenKey) resultsRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }); }, [out?.titles[0]?.text]); // eslint-disable-line

  return (
    <main className="wrap">
      <h1 className="display text-4xl">Studio</h1>
      <p className="mb-6">Describe your release, choose a vibe, then pick what you like.</p>
      <div className="studio">
        <div>
          <IdeaForm {...{ topic, setTopic, kind, setKind, vibe, setVibe, loading }} onSubmit={generate} />
          {error && <p role="alert" className="note">{error} Your text is still here, so you can try again.</p>}
          <History entries={history} onPick={pick} onClear={() => { setHistory([]); saveHistory([]); }} />
        </div>
        <div ref={resultsRef} className="scroll-mt-24" aria-live="polite" aria-busy={loading}>
          {loading && [120, 90, 90, 90].map((h, i) => <div key={i} className="card shimmer mb-4" style={{ height: h }} />)}
          {out && !loading && <Results out={out} kind={outKind} regenKey={regenKey} onRegen={regen} />}
          {!out && !loading && (
            <div className="empty">
              <span className="art vinyl" aria-hidden />
              <h2 className="display text-2xl">Your pack will appear here</h2>
              <p>You get title options with a preview, a description and hashtags.</p>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
