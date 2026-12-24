// Original illustration. It is not a picture of the product.
const Gummy = ({ x, y, s, r, top, side, delay }: { x: number; y: number; s: number; r: number; top: string; side: string; delay: number }) => (
  <g className="animate-drop" style={{ animationDelay: `${delay}ms` }}>
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <ellipse cx="0" cy="62" rx="92" ry="16" fill="#7a3d00" opacity="0.35" />
    <path d="M-90 40C-90-45-52-86 0-86s90 41 90 126c0 14-40 24-90 24s-90-10-90-24Z" fill={side} />
    <path d="M-76 28C-74-40-42-72 0-72s72 30 76 92c-20 16-132 18-152 8Z" fill={top} />
    <path d="M-52-14C-46-42-28-57-6-60" stroke="#fff" strokeWidth="11" strokeLinecap="round" fill="none" opacity="0.7" />
    <circle cx="-58" cy="12" r="6" fill="#fff" opacity="0.6" />
  </g>
  </g>
);

const GummyArt = () => (
  <figure className="overflow-hidden rounded-[2rem] rounded-tr-[8rem] bg-citrus">
    <svg viewBox="0 0 520 460" className="block w-full" aria-hidden="true">
      <circle cx="390" cy="120" r="190" fill="#ffc14d" />
      <Gummy x={190} y={175} s={0.95} r={-12} top="#ff8a1f" side="#d65f00" delay={150} />
      <Gummy x={355} y={285} s={1.15} r={9} top="#ff7a14" side="#c44f00" delay={310} />
      <Gummy x={135} y={335} s={0.62} r={7} top="#ff9d3b" side="#e06f00" delay={470} />
    </svg>
    <figcaption className="px-6 pb-5 text-sm text-ink">Illustration only. The final product may look different.</figcaption>
  </figure>
);

export default GummyArt;
