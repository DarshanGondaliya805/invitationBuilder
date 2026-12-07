/** Repeats a small shape across the width of the page. */
const repeat = (count: number, tile: (x: number, width: number) => string) => {
  const width = 480 / count;
  return `M0 48V30${Array.from({ length: count }, (_, i) => tile(i * width, width)).join('')}V48Z`;
};

const shapes = {
  /** Pointed palace arches. */
  arch: repeat(5, (x, w) =>
    `Q${x + w * 0.04} 16 ${x + w * 0.22} 18Q${x + w * 0.22} 6 ${x + w * 0.5} 2Q${x + w * 0.78} 6 ${x + w * 0.78} 18Q${x + w * 0.96} 16 ${x + w} 30`,
  ),
  /** Soft rolling hills. */
  wave: 'M0 48V26C60 -2 120 4 190 24S330 46 390 18Q440 -2 480 14V48Z',
  /** Round party bunting, upside down. */
  scallop: repeat(10, (x, w) => `A${w / 2} ${w / 2} 0 0 1 ${x + w} 30`),
  /** Lotus petals. */
  lotus: repeat(8, (x, w) => `C${x} 14 ${x + w * 0.36} 16 ${x + w * 0.5} 3C${x + w * 0.64} 16 ${x + w} 14 ${x + w} 30`),
};

type EdgeProps = {
  shape: keyof typeof shapes;
  /** The colour at the top of the section below. */
  fill: string;
  /** A fine line along the edge. */
  trim?: string;
};

/** A shaped border where one scene meets the next, in place of a straight cut. */
export const Edge = ({ shape, fill, trim }: EdgeProps) => (
  <div className="x-edge" aria-hidden="true">
    <svg viewBox="0 0 480 48" preserveAspectRatio="none">
      <path d={shapes[shape]} style={{ fill }} />
      {trim && <path d={shapes[shape]} fill="none" style={{ stroke: trim }} strokeWidth="2.5" vectorEffect="non-scaling-stroke" />}
    </svg>
  </div>
);
