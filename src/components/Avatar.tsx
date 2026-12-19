/** Initials avatar - generated, so there are no photo requests and no layout shift. */
const GRADIENTS = [["#14b8a6", "#0b4a9e"], ["#ffb020", "#f97316"], ["#7fb3ff", "#6d5bd0"], ["#f472b6", "#be3a82"]];

export default function Avatar({ name, size = 64 }: { name: string; size?: number }) {
  const initials = name.split(" ").map((p) => p[0]).slice(0, 2).join("");
  const [a, b] = GRADIENTS[[...name].reduce((s, c) => s + c.charCodeAt(0), 0) % GRADIENTS.length];
  return (
    <span aria-hidden className="grid shrink-0 place-items-center rounded-full font-heading text-white"
      style={{ width: size, height: size, fontSize: size * 0.38, background: `linear-gradient(135deg, ${a}, ${b})` }}>
      {initials}
    </span>
  );
}
