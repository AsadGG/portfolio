import { useEffect, useRef, useState } from "react";

export function BackgroundLayer() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const [supported, setSupported] = useState(true);
  const [lowPower, setLowPower] = useState(false);
  const [still, setStill] = useState(false);

  useEffect(() => {
    const element = canvas.current;
    if (!element) return;
    const context = element.getContext("2d");
    if (!context) {
      setSupported(false);
      return;
    }

    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const compact = window.matchMedia("(pointer: coarse), (width < 768px)");
    // Draw once per size. CSS moves the entire field, so idle frames need no JS.
    function draw() {
      if (!element || !context) return;
      const { width, height } = element.getBoundingClientRect();
      const ratio = Math.min(
        window.devicePixelRatio,
        compact.matches ? 1.25 : 2,
      );
      setLowPower(compact.matches);
      element.width = Math.round(width * ratio);
      element.height = Math.round(height * ratio);
      context.scale(ratio, ratio);
      context.fillStyle = "#ff762e";
      context.shadowColor = "#ff641a";
      context.shadowBlur = 6 * ratio;
      for (let i = 1; i <= (compact.matches ? 48 : 90); i++) {
        const x = ((i * 0.618) % 1) * width;
        const y = ((i * 0.414) % 1) * height;
        context.globalAlpha = 0.3 + (i % 6) / 8;
        context.beginPath();
        context.arc(x, y, i % 5 === 0 ? 1.45 : 0.85, 0, 2 * Math.PI);
        context.fill();
      }
    }
    const updateMotion = () => setStill(motion.matches);
    updateMotion();
    const resize = new ResizeObserver(draw);
    resize.observe(element);
    compact.addEventListener("change", draw);
    motion.addEventListener("change", updateMotion);
    return () => {
      resize.disconnect();
      compact.removeEventListener("change", draw);
      motion.removeEventListener("change", updateMotion);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="absolute inset-y-0 -inset-x-1/4 overflow-hidden bg-background bg-[radial-gradient(ellipse_at_center,#44180966,transparent_68%)] mask-[radial-gradient(ellipse_at_center,black_42%,transparent_72%)]"
      data-background={supported ? "canvas" : "gradient"}
      data-quality={lowPower ? "low" : "high"}
      data-motion={still ? "static" : "animated"}
    >
      <div className="absolute inset-0 bg-[linear-gradient(28deg,transparent_49.6%,#ffffff14_50%,transparent_50.4%),linear-gradient(-28deg,transparent_49.6%,#ffffff14_50%,transparent_50.4%)] bg-size-[170px_90px] bg-center mask-[radial-gradient(ellipse_at_center,transparent_28%,black_52%)]" />
      {supported && (
        <canvas
          ref={canvas}
          className="absolute inset-0 size-full mask-[radial-gradient(ellipse_at_center,transparent_34%,black_52%)] motion-safe:animate-drift"
        />
      )}
    </div>
  );
}
