'use client';

import { useEffect, useRef, useState, type PointerEvent, type ReactNode } from 'react';
import { useWords } from './lang';

type ScratchDateProps = {
  /** The date underneath. */
  children: ReactNode;
  /** The foil's colours, from one corner to the other. */
  foil: string[];
  /** The colour of the hint written on the foil. */
  ink: string;
  onReveal?: () => void;
};

/** How much of the foil must go before the rest falls away. */
const enough = 0.42;

/** The date hides under foil that the guest rubs off with a finger. */
export const ScratchDate = ({ children, foil, ink, onReveal }: ScratchDateProps) => {
  const { t } = useWords();
  const canvas = useRef<HTMLCanvasElement>(null);
  const last = useRef<{ x: number; y: number } | null>(null);
  const [shown, setShown] = useState(false);
  const colors = foil.join(' ');

  useEffect(() => {
    const element = canvas.current;
    const context = element?.getContext('2d');
    if (!element || !context || shown) return;

    const paint = () => {
      const { width, height } = element.getBoundingClientRect();
      if (!width) return;
      const ratio = Math.min(window.devicePixelRatio, 2);
      element.width = width * ratio;
      element.height = height * ratio;
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      context.globalCompositeOperation = 'source-over';

      const stops = colors.split(' ');
      const shade = context.createLinearGradient(0, 0, width, height);
      stops.forEach((color, i) => shade.addColorStop(i / (stops.length - 1), color));
      context.fillStyle = shade;
      context.fillRect(0, 0, width, height);
      // Flecks make it read as foil rather than a flat block.
      for (let i = 0; i < 260; i++) {
        context.fillStyle = `rgb(255 255 255 / ${Math.random() * 0.55})`;
        context.fillRect(Math.random() * width, Math.random() * height, 1.6, 1.6);
      }
      context.fillStyle = ink;
      context.font = `600 15px ${getComputedStyle(element).fontFamily}`;
      context.textAlign = 'center';
      context.textBaseline = 'middle';
      context.fillText(t.scratch.hint, width / 2, height / 2, width - 24);
    };

    paint();
    // The hint needs the right lettering, which may still be on its way.
    document.fonts.ready.then(paint);
  }, [colors, ink, shown, t]);

  const finish = () => {
    setShown(true);
    onReveal?.();
  };

  const rub = (event: PointerEvent<HTMLCanvasElement>) => {
    const element = canvas.current;
    const context = element?.getContext('2d');
    if (!element || !context || !last.current) return;
    const box = element.getBoundingClientRect();
    const point = { x: event.clientX - box.left, y: event.clientY - box.top };
    context.globalCompositeOperation = 'destination-out';
    context.lineWidth = 42;
    context.lineCap = 'round';
    context.beginPath();
    context.moveTo(last.current.x, last.current.y);
    context.lineTo(point.x + 0.1, point.y);
    context.stroke();
    last.current = point;
  };

  const start = (event: PointerEvent<HTMLCanvasElement>) => {
    const box = event.currentTarget.getBoundingClientRect();
    last.current = { x: event.clientX - box.left, y: event.clientY - box.top };
    event.currentTarget.setPointerCapture(event.pointerId);
    rub(event);
  };

  const stop = () => {
    const element = canvas.current;
    const context = element?.getContext('2d');
    if (!element || !context || !last.current) return;
    last.current = null;

    const { data } = context.getImageData(0, 0, element.width, element.height);
    let looked = 0;
    let cleared = 0;
    for (let i = 3; i < data.length; i += 64) {
      looked++;
      if (data[i] === 0) cleared++;
    }
    if (cleared / looked > enough) finish();
  };

  return (
    <div className={`x-scratch ${shown ? 'is-shown' : ''}`}>
      {children}
      <canvas
        ref={canvas}
        aria-hidden="true"
        onPointerDown={start}
        onPointerMove={rub}
        onPointerUp={stop}
        onPointerCancel={stop}
      />
      {!shown && (
        <button type="button" className="x-scratch-skip" onClick={finish}>
          {t.scratch.show}
        </button>
      )}
    </div>
  );
};
