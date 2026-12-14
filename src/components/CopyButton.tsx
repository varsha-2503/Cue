"use client";
import { useState } from "react";

export default function CopyButton({ text, label = "Copy", className = "ghost" }: { text: string; label?: string; className?: string }) {
  const [done, setDone] = useState(false);
  async function copy() {
    try { await navigator.clipboard.writeText(text); } catch { return; }
    setDone(true);
    setTimeout(() => setDone(false), 1400);
  }
  return (
    <button type="button" onClick={copy} className={className} aria-live="polite">
      {done ? "Copied ✓" : label}
    </button>
  );
}
