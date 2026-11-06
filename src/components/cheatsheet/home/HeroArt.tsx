/* Hero illustration: a tilted code window with a floating "what you get"
   checklist and a handwritten note. Pure inline SVG (no image assets, no
   client JS) so it scales, themes and prints cleanly. Decorative — hidden
   from assistive tech, the same information is in the hero copy. */

const CODE_ROWS: { x: number; w: number; fill: string }[][] = [
  [
    { x: 0, w: 34, fill: "#f472b6" },
    { x: 40, w: 58, fill: "#93c5fd" },
    { x: 104, w: 26, fill: "#fbbf24" },
  ],
  [
    { x: 12, w: 46, fill: "#34d399" },
    { x: 64, w: 78, fill: "#94a3b8" },
  ],
  [
    { x: 12, w: 28, fill: "#c084fc" },
    { x: 46, w: 40, fill: "#fbbf24" },
    { x: 92, w: 62, fill: "#93c5fd" },
  ],
  [
    { x: 0, w: 52, fill: "#f87171" },
    { x: 58, w: 34, fill: "#34d399" },
  ],
  [
    { x: 12, w: 70, fill: "#94a3b8" },
    { x: 88, w: 30, fill: "#f472b6" },
  ],
  [
    { x: 0, w: 40, fill: "#60a5fa" },
    { x: 46, w: 54, fill: "#fbbf24" },
    { x: 106, w: 24, fill: "#34d399" },
  ],
];

const CHECKLIST = [
  "Cheat Sheets",
  "Quick Syntax",
  "Useful Commands",
  "Real Examples",
];

export default function HeroArt() {
  return (
    <div className="dc-hero-art">
      <svg viewBox="0 0 560 330" role="presentation" aria-hidden="true">
        <defs>
          <radialGradient id="dcGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#16a34a" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#16a34a" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="dcScreen" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#0c1b33" />
            <stop offset="100%" stopColor="#071021" />
          </linearGradient>
          <linearGradient id="dcBase" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1d4ed8" />
            <stop offset="100%" stopColor="#1e3a8a" />
          </linearGradient>
        </defs>

        {/* ambient glow */}
        <ellipse cx="300" cy="160" rx="250" ry="150" fill="url(#dcGlow)" />

        {/* little "sparks" at the left, like the reference art */}
        <g strokeWidth="4" strokeLinecap="round">
          <path d="M34 104 L54 96" stroke="#fbbf24" />
          <path d="M26 124 L48 124" stroke="#22c55e" />
          <path d="M32 146 L52 154" stroke="#f87171" />
          <path d="M44 168 L60 178" stroke="#60a5fa" />
        </g>

        {/* code window */}
        <g transform="rotate(-1.6 235 160)">
          <rect
            x="74"
            y="52"
            width="332"
            height="206"
            rx="16"
            fill="url(#dcScreen)"
            stroke="#2563eb"
            strokeWidth="3.5"
          />

          <text
            x="104"
            y="112"
            fill="#7dd3fc"
            fontFamily="var(--font-family-code, monospace)"
            fontSize="38"
            fontWeight="700"
          >
            &lt;/&gt;
          </text>

          <g>
            {CODE_ROWS.map((row, rowIndex) => (
              <g
                key={rowIndex}
                transform={`translate(104 ${140 + rowIndex * 19})`}
              >
                {row.map((bar) => (
                  <rect
                    key={`${rowIndex}-${bar.x}`}
                    x={bar.x}
                    y="0"
                    width={bar.w}
                    height="7"
                    rx="3.5"
                    fill={bar.fill}
                    opacity="0.92"
                  />
                ))}
              </g>
            ))}
          </g>
        </g>

        {/* laptop base */}
        <path d="M62 262 H418 L442 280 H38 Z" fill="url(#dcBase)" />
        <rect
          x="38"
          y="278"
          width="404"
          height="5"
          rx="2.5"
          fill="#22c55e"
          opacity="0.55"
        />

        {/* floating checklist card */}
        <g>
          <rect
            x="300"
            y="100"
            width="212"
            height="148"
            rx="13"
            fill="#0b1220"
            stroke="rgba(255,255,255,0.14)"
            strokeWidth="1.5"
          />
          {CHECKLIST.map((label, index) => {
            const y = 130 + index * 31;
            return (
              <g key={label}>
                <circle cx="323" cy={y - 4} r="9" fill="#22c55e" />
                <path
                  d={`M318.5 ${y - 4} l3.2 3.2 5.3 -5.6`}
                  fill="none"
                  stroke="#052e16"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <text
                  x="342"
                  y={y}
                  fill="#e8eaed"
                  fontFamily="var(--font-sans, system-ui, sans-serif)"
                  fontSize="13"
                  fontWeight="600"
                >
                  {label}
                </text>
              </g>
            );
          })}
        </g>

        {/* handwritten note + arrow */}
        <g className="dc-scribble" fill="#ffffff">
          <text x="478" y="26" fontSize="17" textAnchor="middle">
            Small
          </text>
          <text x="478" y="46" fontSize="17" textAnchor="middle">
            Commands
          </text>
          <text x="478" y="66" fontSize="17" textAnchor="middle">
            Big Impact
          </text>
        </g>
        <path
          d="M452 76 C 430 84, 418 92, 412 104"
          fill="none"
          stroke="#ffffff"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
        <path
          d="M412 104 L418 94 M412 104 L422 105"
          fill="none"
          stroke="#ffffff"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}
