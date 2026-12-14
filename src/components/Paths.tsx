export default function Paths() {
  return (
    <svg className="paths" viewBox="0 0 1200 600" preserveAspectRatio="none" aria-hidden>
      {Array.from({ length: 12 }, (_, i) => (
        <path key={i} pathLength={1} d={`M-50 ${80 + i * 28} C 300 ${i * 10}, 700 ${520 - i * 12}, 1250 ${120 + i * 34}`} style={{ animationDelay: `${-i * 1.3}s` }} />
      ))}
    </svg>
  );
}
