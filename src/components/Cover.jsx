// Generative cover art so the project works with no image files.
export default function Cover({ art, colors, label }) {
  const [a, b, c] = colors;
  return (
    <svg viewBox="0 0 400 300" role="img" aria-label={label} preserveAspectRatio="xMidYMid slice" className="cover">
      <rect width="400" height="300" fill={a} />
      {art === "rings" && (
        <g fill="none" stroke={b} strokeWidth="14">
          {[110, 80, 50, 22].map((r, i) => (
            <circle key={r} cx="200" cy="150" r={r} stroke={i % 2 ? c : b} />
          ))}
        </g>
      )}
      {art === "bars" && (
        <g>
          {[0, 1, 2, 3, 4, 5, 6].map((i) => (
            <rect key={i} x={30 + i * 52} y={300 - (60 + ((i * 47) % 150))} width="34" height={60 + ((i * 47) % 150)} fill={i % 3 ? b : c} />
          ))}
        </g>
      )}
      {art === "arcs" && (
        <g fill="none" strokeWidth="26">
          <path d="M-20 300 A220 220 0 0 1 420 300" stroke={b} />
          <path d="M40 300 A160 160 0 0 1 360 300" stroke={c} />
          <path d="M100 300 A100 100 0 0 1 300 300" stroke={b} />
        </g>
      )}
      {art === "grid" && (
        <g>
          {Array.from({ length: 24 }).map((_, i) => {
            const x = (i % 6) * 66 + 4;
            const y = Math.floor(i / 6) * 74 + 4;
            return <rect key={i} x={x} y={y} width="58" height="66" rx={i % 5 === 0 ? 29 : 4} fill={i % 4 === 0 ? b : i % 3 === 0 ? c : "none"} stroke={b} strokeWidth="2" />;
          })}
        </g>
      )}
      {art === "blob" && (
        <g>
          <path d="M70 170c0-80 80-120 150-100s110 90 70 150-170 70-200 10c-14-26-20-34-20-60z" fill={b} />
          <circle cx="250" cy="120" r="46" fill={c} />
        </g>
      )}
    </svg>
  );
}
