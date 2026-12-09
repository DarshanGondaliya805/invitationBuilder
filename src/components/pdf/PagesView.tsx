'use client';

import { useEffect, useRef, useState } from 'react';

const SHEET = 560; // an A5 page is about 560 pixels wide

/** Shows the printed pages of the card inside the site, shrunk to fit a phone. */
export const PagesView = ({ src }: { src: string }) => {
  const frame = useRef<HTMLIFrameElement>(null);
  const box = useRef<HTMLDivElement>(null);
  const [height, setHeight] = useState(900);
  const [scale, setScale] = useState(1);

  useEffect(() => {
    const fit = () => setScale(Math.min(1, box.current!.clientWidth / SHEET));
    fit();
    const watcher = new ResizeObserver(fit);
    watcher.observe(box.current!);
    return () => watcher.disconnect();
  }, []);

  const measure = () => {
    const doc = frame.current?.contentDocument;
    // The last page's bottom edge: a one-page card must not leave empty room below it.
    const main = doc?.querySelector('main');
    if (main) setHeight(Math.ceil(main.getBoundingClientRect().bottom + (doc?.defaultView?.scrollY ?? 0)));
    else if (doc) setHeight(doc.documentElement.scrollHeight);
  };

  return (
    <div ref={box} className="pf-pages-view" style={{ height: height * scale }}>
      <iframe
        ref={frame}
        src={src}
        title="Your PDF pages"
        width={SHEET}
        height={height}
        style={{ transform: `scale(${scale})` }}
        onLoad={() => {
          measure();
          // Long names shrink after the fonts load, so look again.
          setTimeout(measure, 1200);
        }}
      />
    </div>
  );
};
