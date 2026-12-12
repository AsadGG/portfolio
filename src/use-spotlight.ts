import { type PointerEvent, useRef } from "react";

/** Move the card's spotlight without triggering React renders. */
export function useSpotlight<T extends HTMLElement>() {
  const frame = useRef(0);

  const onPointerMove = (event: PointerEvent<T>) => {
    if (event.pointerType !== "mouse") return;
    const element = event.currentTarget;
    const { clientX, clientY } = event;

    cancelAnimationFrame(frame.current);
    frame.current = requestAnimationFrame(() => {
      const bounds = element.getBoundingClientRect();
      const x = (clientX - bounds.left) / bounds.width;
      const y = (clientY - bounds.top) / bounds.height;
      element.style.setProperty("--mx", `${(x * 100).toFixed(2)}%`);
      element.style.setProperty("--my", `${(y * 100).toFixed(2)}%`);
    });
  };

  const onPointerLeave = () => {
    cancelAnimationFrame(frame.current);
  };

  return { onPointerMove, onPointerLeave };
}
