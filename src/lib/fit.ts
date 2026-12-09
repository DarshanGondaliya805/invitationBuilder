/**
 * Runs inside the print page. A family that fills in everything gets smaller type instead of
 * cut-off lines, and spare room at the bottom of a page gets its painting.
 */
export const fitPages = () => {
  for (const box of document.querySelectorAll<HTMLElement>('.kt-fit')) {
    const words = box.querySelector<HTMLElement>('.kt-flow')!;
    const height = () => words.getBoundingClientRect().height;
    for (let zoom = 1; zoom > 0.5 && height() > box.clientHeight; zoom -= 0.02) words.style.zoom = String(zoom);

    const painting = box.querySelector<HTMLElement>('.kt-fill');
    if (!painting) continue;
    const room = box.clientHeight - height() - 14;
    if (room > 110) painting.style.height = `${Math.min(room, 310)}px`;
    else painting.remove();
  }
};

