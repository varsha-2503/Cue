"use client";
import Link from "next/link";
import Paths from "../components/Paths";
import { MotionConfig, motion } from "framer-motion";

const SLEEVES = [
  ["Last Train Home", "song", "a lo-fi song about missing the last train home", "#BFE4F7"],
  ["Orbit", "film", "a short film about an astronaut who forgets how to go home", "#FFD3B6"],
  ["Neon Rain", "song", "synthwave ode to rainy night drives in Tokyo", "#D9CCFF"],
  ["The Orchard", "film", "a family drama set during the final harvest of an orchard", "#BDEBD3"],
  ["Paper Suns", "song", "an indie pop song about childhood summers", "#FFEAA0"],
];
const STEPS = [
  ["Describe it", "One sentence about your song or film, plus a vibe."],
  ["Pick your pack", "Compare titles and see each one as it could look on YouTube."],
  ["Release it", "Copy everything, then work through the release checklist."],
];

export default function Home() {
  return (
    <MotionConfig reducedMotion="user">
      <main className="wrap">
        <section className="hero">
          <Paths />
          <h1 className="display">You made it.<em>Now get it heard.</em></h1>
          <p>Titles, a description and hashtags for your next song or film, ready to paste into YouTube.</p>
          <Link href="/studio" className="btn">Create my release pack</Link>
        </section>

        <div className="fan" aria-label="Try an example">
          {SLEEVES.map(([name, kind, topic, color], i) => (
            <motion.div key={name} className="slot"
              initial={{ rotate: 0, x: 0, y: 40, opacity: 0 }}
              animate={{ rotate: (i - 2) * 9, x: `${(i - 2) * 72}%`, y: Math.abs(i - 2) * 22, opacity: 1 }}
              transition={{ type: "spring", stiffness: 90, damping: 14, delay: 0.15 }}>
              <Link href={{ pathname: "/studio", query: { topic, kind } }} className="sleeve" style={{ background: color }}>
                <span className={kind === "song" ? "art vinyl" : "art reel"} aria-hidden />
                <strong>{name}</strong><small>Try this {kind}</small>
              </Link>
            </motion.div>
          ))}
        </div>

        <ol className="steps">
          {STEPS.map(([t, d]) => <li key={t}><h2 className="display">{t}</h2><p>{d}</p></li>)}
        </ol>
      </main>
    </MotionConfig>
  );
}
