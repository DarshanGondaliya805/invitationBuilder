type Point = { x: number; y: number };

type ArchOptions = {
  x0: number;
  x1: number;
  top: number;
  spring: number;
  bottom: number;
  lobes?: number;
  bulge?: number;
  /** Divide coordinates by this size, for clipPathUnits="objectBoundingBox". */
  unit?: { width: number; height: number };
};

const bezier = (a: number, b: number, c: number, d: number, t: number) => {
  const u = 1 - t;
  return u * u * u * a + 3 * u * u * t * b + 3 * u * t * t * c + t * t * t * d;
};

/** Outline of a cusped (multifoil) palace arch opening, as an SVG path. */
export const cuspedArch = ({ x0, x1, top, spring, bottom, lobes = 5, bulge = 0.3, unit }: ArchOptions) => {
  const mid = (x0 + x1) / 2;
  const half = mid - x0;
  const rise = spring - top;

  const points: Point[] = Array.from({ length: lobes + 1 }, (_, i) => ({
    x: bezier(x0, x0, mid - half * 0.5, mid, i / lobes),
    y: bezier(spring, spring - rise * 0.62, top + rise * 0.2, top, i / lobes),
  }));

  const controls: Point[] = points.slice(1).map((to, i) => {
    const from = points[i];
    return {
      x: (from.x + to.x) / 2 + (to.y - from.y) * bulge,
      y: (from.y + to.y) / 2 - (to.x - from.x) * bulge,
    };
  });

  const mirror = ({ x, y }: Point): Point => ({ x: x0 + x1 - x, y });
  const at = ({ x, y }: Point) =>
    unit ? `${(x / unit.width).toFixed(4)} ${(y / unit.height).toFixed(4)}` : `${x.toFixed(2)} ${y.toFixed(2)}`;

  const rising = controls.map((c, i) => `Q${at(c)} ${at(points[i + 1])}`).join('');
  const falling = controls
    .map((c, i) => `Q${at(mirror(c))} ${at(mirror(points[i]))}`)
    .reverse()
    .join('');

  return `M${at({ x: x0, y: bottom })}L${at(points[0])}${rising}${falling}L${at({ x: x1, y: bottom })}Z`;
};
