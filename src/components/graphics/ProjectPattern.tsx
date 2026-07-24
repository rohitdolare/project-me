/** Deterministic abstract SVG pattern for a project card — unique per id. */
export function ProjectPattern({ id }: { id: string }) {
  let hash = 0;
  for (let i = 0; i < id.length; i++) {
    hash = (hash * 31 + id.charCodeAt(i)) >>> 0;
  }
  const a = (hash % 60) + 20;
  const b = ((hash >> 8) % 80) + 40;
  const c = ((hash >> 16) % 50) + 30;
  const rot = hash % 360;
  const gradId = `pg-${id.replace(/[^a-zA-Z0-9_-]/g, "")}`;

  return (
    <svg
      viewBox="0 0 320 120"
      className="absolute inset-0 h-full w-full opacity-60 transition duration-500 group-hover:opacity-90"
      aria-hidden
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id={gradId} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#7ee0ff" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#c4a574" stopOpacity="0.2" />
        </linearGradient>
      </defs>
      <rect width="320" height="120" fill="#0a0f18" />
      <g
        transform={`rotate(${rot * 0.08} 160 60)`}
        stroke={`url(#${gradId})`}
        fill="none"
      >
        <circle cx={80 + a} cy={60} r={28 + (hash % 20)} strokeWidth="1" />
        <circle cx={200 - b * 0.3} cy={50} r={18 + (c % 15)} strokeWidth="1" />
        <path
          d={`M20 ${40 + (hash % 20)} Q160 ${10 + (a % 30)} 300 ${50 + (b % 25)}`}
          strokeWidth="1.2"
        />
        <path
          d={`M30 ${90 - (c % 20)} Q140 ${100} 290 ${70 + (hash % 15)}`}
          strokeWidth="1"
          strokeDasharray="4 6"
        />
        <rect
          x={140 + (hash % 30)}
          y={35}
          width="36"
          height="36"
          rx="4"
          transform={`rotate(45 ${158 + (hash % 30)} 53)`}
          strokeWidth="1"
        />
      </g>
      {[0, 1, 2, 3, 4].map((i) => (
        <circle
          key={i}
          cx={40 + i * 60 + (hash % 17)}
          cy={30 + ((hash + i * 37) % 60)}
          r="2"
          fill="#7ee0ff"
          fillOpacity="0.55"
        />
      ))}
    </svg>
  );
}
