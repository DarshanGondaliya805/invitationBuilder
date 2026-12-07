import { cuspedArch } from './arch';

const shapes = {
  'rp-clip-card': { width: 340, height: 520, spring: 128, lobes: 5 },
  'rp-clip-photo': { width: 300, height: 400, spring: 124, lobes: 5 },
  'rp-clip-window': { width: 80, height: 108, spring: 40, lobes: 3 },
};

type Shape = keyof typeof shapes;

const path = (id: Shape, unit?: { width: number; height: number }) => {
  const { width, height, spring, lobes } = shapes[id];
  return cuspedArch({
    x0: width * 0.025,
    x1: width * 0.975,
    top: height * 0.012,
    spring,
    bottom: height,
    lobes,
    bulge: 0.2,
    unit,
  });
};

/** Shared jharokha shapes, referenced from CSS with clip-path: url(#id). */
export const ArchClips = () => (
  <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true">
    <defs>
      {(Object.keys(shapes) as Shape[]).map((id) => (
        <clipPath key={id} id={id} clipPathUnits="objectBoundingBox">
          <path d={path(id, shapes[id])} />
        </clipPath>
      ))}
    </defs>
  </svg>
);

/** The gold edge drawn over a clipped picture. Stretch it to the picture's box. */
export const ArchOutline = ({ shape }: { shape: Shape }) => {
  const { width, height } = shapes[shape];
  const d = path(shape);
  return (
    <svg className="rp-outline" viewBox={`0 0 ${width} ${height}`} preserveAspectRatio="none" aria-hidden="true">
      <path d={d} />
      <path d={d} transform={`translate(${width * 0.035} ${height * 0.03}) scale(0.93 0.97)`} />
    </svg>
  );
};
