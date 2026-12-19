/** Hero illustration built from separate layers so every animation is a GPU-composited CSS transform/opacity
 *  on its own element (no per-frame SVG repaint). Pure SVG/CSS: zero image requests, zero layout shift. */
const STARS_A: [number, number, number][] = [[60, 70, 2.2], [330, 52, 2.4], [500, 210, 2], [110, 150, 1.4], [455, 330, 1.7], [300, 440, 1.5]];
const STARS_B: [number, number, number][] = [[150, 30, 1.6], [470, 96, 1.8], [40, 220, 1.6], [400, 20, 1.5], [30, 380, 2], [480, 440, 2]];

const layer = "absolute inset-0 h-full w-full";

export default function HeroArt({ className = "" }: { className?: string }) {
  return (
    <div role="img" aria-label="A rocket launching past a planet" className={`relative aspect-[520/480] ${className}`}>
      {/* stars + planet: one static layer */}
      <svg aria-hidden viewBox="0 0 520 480" className={layer}>
        <defs>
          <radialGradient id="planet" cx="35%" cy="30%" r="85%">
            <stop offset="0" stopColor="#9fe7f2" /><stop offset=".55" stopColor="#3f9be0" /><stop offset="1" stopColor="#1b4ea8" />
          </radialGradient>
          <clipPath id="clipPlanet"><circle cx="260" cy="300" r="150" /></clipPath>
        </defs>
        {[...STARS_A, ...STARS_B].map(([x, y, r]) => <circle key={`${x}-${y}`} cx={x} cy={y} r={r} fill="#fff" opacity=".8" />)}
        <circle cx="260" cy="300" r="150" fill="url(#planet)" />
        <g clipPath="url(#clipPlanet)" fill="#2fc7a5" opacity=".85">
          <path d="M140 250c30-30 70-30 95-10s10 50-20 60-80 10-75-50z" />
          <path d="M290 330c35-20 85-5 105 25s0 70-40 70-85-35-65-95z" />
          <path d="M205 395c25-12 55-5 60 15s-30 35-60 20z" />
        </g>
        <circle cx="260" cy="300" r="150" fill="none" stroke="#fff" strokeOpacity=".18" strokeWidth="2" />
      </svg>

      {/* orbit ring + satellite: its own layer, gently rocks via a composited transform */}
      <svg aria-hidden viewBox="0 0 520 480" className={`${layer} orbit-layer`}>
        <g transform="rotate(-18 260 300)">
          <ellipse cx="260" cy="300" rx="215" ry="58" fill="none" stroke="#fff" strokeOpacity=".55" strokeWidth="2" strokeDasharray="3 9" strokeLinecap="round" />
          <circle cx="475" cy="300" r="9" fill="#ffb020" /><circle cx="475" cy="300" r="15" fill="#ffb020" opacity=".25" />
        </g>
      </svg>

      {/* rocket: small SVG positioned over the planet's shoulder; the wrapper floats */}
      <div className="rocket-float absolute" style={{ left: "58.08%", top: "-2.5%", width: "42.3%", height: "54.2%" }}>
        <svg aria-hidden viewBox="-110 -110 220 260" className="h-full w-full overflow-visible">
          <defs>
            <linearGradient id="body" x1="0" x2="1"><stop offset="0" stopColor="#dbe7f7" /><stop offset=".5" stopColor="#fff" /><stop offset="1" stopColor="#c3d5ee" /></linearGradient>
            <linearGradient id="fire" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff3b0" /><stop offset=".45" stopColor="#ffb020" /><stop offset="1" stopColor="#ff5a36" stopOpacity=".1" /></linearGradient>
          </defs>
          <g transform="rotate(38)">
            <g className="flame"><path d="M-13 58Q0 150 13 58Z" fill="url(#fire)" /><path d="M-6 58Q0 108 6 58Z" fill="#fff6c8" opacity=".9" /></g>
            <path d="M-34 14L-66 62v16l36-26z" fill="#14b8a6" /><path d="M34 14l32 48v16L30 52z" fill="#14b8a6" />
            <path d="M0-84C30-58 40-12 33 52h-66C-40-12-30-58 0-84z" fill="url(#body)" />
            <path d="M0-84C15-71 24-54 28-42h-56C-24-54-15-71 0-84z" fill="#14b8a6" />
            <circle cx="0" cy="-6" r="16" fill="#0a2c66" stroke="#b9d2f3" strokeWidth="5" /><circle cx="-5" cy="-11" r="4.5" fill="#fff" opacity=".7" />
            <rect x="-15" y="52" width="30" height="10" rx="3" fill="#8fa3bf" />
          </g>
        </svg>
      </div>
    </div>
  );
}
