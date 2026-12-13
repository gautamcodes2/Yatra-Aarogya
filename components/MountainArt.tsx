import type { ArtPalette, ArtShape } from "@/lib/treks";

/**
 * Flat mountain illustration shown in place of a photo until real photos
 * are added to public/treks/<slug>/.
 */

const shapes: Record<ArtShape, { far: string; caps: string; mid: string; near: string }> = {
  A: {
    far: "0,175 50,140 95,160 165,62 215,120 255,100 310,140 360,115 400,135 400,250 0,250",
    caps: "M143,92 L165,62 L192,95 L178,90 L166,99 L154,89 Z",
    mid: "0,205 70,165 130,190 210,150 290,195 350,170 400,185 400,250 0,250",
    near: "0,232 90,212 190,228 290,206 400,224 400,250 0,250",
  },
  B: {
    far: "0,150 60,125 120,150 200,110 255,58 290,90 320,68 370,120 400,105 400,250 0,250",
    caps: "M236,78 L255,58 L270,72 L262,76 L254,72 L246,80 Z M306,79 L320,68 L333,82 L326,80 L320,84 L314,79 Z",
    mid: "0,200 80,160 150,190 230,150 300,192 360,165 400,180 400,250 0,250",
    near: "0,230 110,214 210,230 310,208 400,222 400,250 0,250",
  },
  C: {
    far: "0,165 70,120 120,138 175,80 205,96 240,55 280,92 330,78 400,128 400,250 0,250",
    caps: "M226,72 L240,55 L262,76 L252,72 L242,79 L232,71 Z M165,91 L175,80 L189,88 L181,89 L175,94 L169,90 Z",
    mid: "0,200 60,175 150,195 230,160 310,190 400,165 400,250 0,250",
    near: "0,228 120,210 220,232 330,208 400,220 400,250 0,250",
  },
  D: {
    far: "0,150 80,110 140,130 220,88 300,125 360,100 400,115 400,250 0,250",
    caps: "M209,94 L220,88 L234,95 L224,97 L216,99 Z",
    mid: "0,190 40,170 90,176 130,150 180,160 240,140 300,170 360,155 400,165 400,250 0,250",
    near: "0,226 100,214 200,228 300,212 400,222 400,250 0,250",
  },
};

const palettes: Record<ArtPalette, { sky: string; sun: string; far: string; mid: string; near: string }> = {
  annapurna: { sky: "#9CC3E6", sun: "#FDF6E3", far: "#5B6F8C", mid: "#3E5470", near: "#6B5A3E" },
  khumbu: { sky: "#A9C7E8", sun: "#FFFFFF", far: "#4E5D78", mid: "#2F3E57", near: "#57534E" },
  sunrise: { sky: "#F4C7A1", sun: "#FFE8C2", far: "#6D5C7A", mid: "#4A3F5C", near: "#3F5A3A" },
  forest: { sky: "#B5D3EA", sun: "#FFFFFF", far: "#5E7891", mid: "#365A4A", near: "#2F4A35" },
  langtang: { sky: "#BFD8EA", sun: "#FFFFFF", far: "#5E7A8A", mid: "#2F5D50", near: "#3F6B45" },
  manaslu: { sky: "#B7D3E9", sun: "#FFFFFF", far: "#607A8F", mid: "#3D5A6B", near: "#4F6B3F" },
  lakes: { sky: "#A7D4E4", sun: "#FFFFFF", far: "#4F6A86", mid: "#2C6E7A", near: "#4B5563" },
  mustang: { sky: "#E9C9A3", sun: "#FFF4E0", far: "#B07A52", mid: "#8C5A3C", near: "#C79A6B" },
  kanch: { sky: "#C9D6EC", sun: "#FFFFFF", far: "#55607A", mid: "#343F5A", near: "#4A5A3F" },
};

const flagColours = ["#2563EB", "#F8FAFC", "#DC2626", "#16A34A", "#FACC15", "#2563EB"];
const flagPositions = [
  [51, 211],
  [75, 207],
  [99, 204],
  [123, 203],
  [147, 203],
  [171, 204],
];

export function MountainArt({
  shape,
  palette,
  className = "",
}: {
  shape: ArtShape;
  palette: ArtPalette;
  className?: string;
}) {
  const s = shapes[shape];
  const p = palettes[palette];
  return (
    <svg
      viewBox="0 0 400 250"
      preserveAspectRatio="xMidYMid slice"
      className={className}
      aria-hidden="true"
    >
      <rect width="400" height="250" fill={p.sky} />
      <circle cx="335" cy="50" r="16" fill={p.sun} />
      <polygon points={s.far} fill={p.far} />
      <path d={s.caps} fill="#F8FAFC" />
      <polygon points={s.mid} fill={p.mid} />
      <path d="M40,214 Q120,196 200,206" stroke="#1F2937" strokeWidth="1" fill="none" />
      {flagPositions.map(([x, y], i) => (
        <rect key={i} x={x} y={y} width="10" height="12" fill={flagColours[i]} />
      ))}
      <polygon points={s.near} fill={p.near} />
    </svg>
  );
}
