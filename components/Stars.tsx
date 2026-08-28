function seededRandom(seed: number) {
  let s = seed;
  return () => {
    s = (s * 1103515245 + 12345) & 0x7fffffff;
    return s / 0x7fffffff;
  };
}

const rand = seededRandom(42);

const STARS = Array.from({ length: 34 }).map((_, i) => ({
  id: i,
  top: `${(rand() * 92 + 2).toFixed(1)}%`,
  left: `${(rand() * 62 + 2).toFixed(1)}%`,
  size: 3 + Math.floor(rand() * 6),
  duration: 2.4 + rand() * 2.6,
  delay: rand() * 4,
}));

export default function Stars() {
  return (
    <div className="stars" aria-hidden="true">
      {STARS.map((s) => (
        <span
          key={s.id}
          className="star"
          style={
            {
              top: s.top,
              left: s.left,
              "--star-size": `${s.size}px`,
              "--star-duration": `${s.duration}s`,
              "--star-delay": `${s.delay}s`,
            } as React.CSSProperties
          }
        />
      ))}
    </div>
  );
}
