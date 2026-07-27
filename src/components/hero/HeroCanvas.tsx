import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const LOGICAL_FRAME_COUNT = 105;

const currentFrame = (logicalIndex: number) => {
  const realIndex = logicalIndex * 2;
  return `/hero-frames/frame_${realIndex.toString().padStart(4, "0")}.webp`;
};

// ─── CANVAS ANIMATION — works on both mobile and desktop ───
function HeroAnimated() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [loaded, setLoaded] = useState(false);
  const imgArrayRef = useRef<HTMLImageElement[]>(new Array(LOGICAL_FRAME_COUNT));
  const loadWindowRef = useRef(0);
  const animationRef = useRef({ frame: 0 });

  // Load frames from loadWindowRef.current+1 up to `target`
  const loadFramesUpTo = (target: number) => {
    const start = Math.max(1, loadWindowRef.current + 1);
    const end = Math.min(LOGICAL_FRAME_COUNT, target);
    for (let i = start; i <= end; i++) {
      const img = new Image();
      img.decoding = "async";
      // High priority for first 15 frames, low for rest to not block menu images
      img.fetchPriority = i <= 15 ? "high" : "low";
      img.src = currentFrame(i);
      imgArrayRef.current[i - 1] = img;
    }
    loadWindowRef.current = Math.max(loadWindowRef.current, end);
  };

  useEffect(() => {
    const init = async () => {
      // Frame 1 — load immediately, user must see something instantly
      const first = new Image();
      first.fetchPriority = "high";
      first.decoding = "async";
      first.src = currentFrame(1);
      imgArrayRef.current[0] = first;
      await new Promise((r) => { first.onload = r; first.onerror = r; });
      setLoaded(true);
      loadWindowRef.current = 1;

      // Preload 20 frames immediately for a big scroll buffer
      // Then wait 350ms and load the rest — so menu images/fonts get priority first
      loadFramesUpTo(20);
      setTimeout(() => loadFramesUpTo(LOGICAL_FRAME_COUNT), 350);
    };
    init();
  }, []);

  useGSAP(() => {
    if (!loaded || !canvasRef.current) return;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const render = () => {
      let idx = animationRef.current.frame;
      let img = imgArrayRef.current[idx];

      // Bidirectional fallback — find nearest ready frame in either direction
      if (!img || !img.complete || img.naturalHeight === 0) {
        let backIdx = idx - 1;
        let fwdIdx = idx + 1;
        let found = false;
        while (backIdx >= 0 || fwdIdx < LOGICAL_FRAME_COUNT) {
          if (backIdx >= 0) {
            const b = imgArrayRef.current[backIdx];
            if (b && b.complete && b.naturalHeight !== 0) { img = b; found = true; break; }
            backIdx--;
          }
          if (fwdIdx < LOGICAL_FRAME_COUNT) {
            const f = imgArrayRef.current[fwdIdx];
            if (f && f.complete && f.naturalHeight !== 0) { img = f; found = true; break; }
            fwdIdx++;
          }
          if (backIdx < 0 && fwdIdx >= LOGICAL_FRAME_COUNT) break;
        }
        if (!found) return;
      }

      if (img && img.complete && img.naturalHeight !== 0) {
        const cR = canvas.width / canvas.height;
        const iR = img.width / img.height;
        let dw, dh, ox, oy;
        if (cR > iR) { dh = canvas.height; dw = dh * iR; }
        else { dw = canvas.width; dh = dw / iR; }
        ox = (canvas.width - dw) / 2;
        oy = (canvas.height - dh) / 2;
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.drawImage(img, ox, oy, dw, dh);
      }
    };

    const onResize = () => {
      const w = canvas.parentElement;
      if (w) {
        canvas.width = w.clientWidth;
        canvas.height = w.clientHeight;
        render();
      }
    };
    window.addEventListener("resize", onResize);
    // rAF for accurate sizing on first render (more reliable than setTimeout 0)
    requestAnimationFrame(onResize);

    const hero = document.getElementById("hero-section");
    if (!hero) return;

    ScrollTrigger.create({
      trigger: hero,
      start: "top top",
      end: "+=2500",
      pin: true,
      scrub: 0.5,
      onUpdate: (self) => {
        const target = Math.round(self.progress * (LOGICAL_FRAME_COUNT - 1));
        // 30-frame lookahead — frames load well before needed on any speed connection
        loadFramesUpTo(target + 30);
        gsap.to(animationRef.current, {
          frame: target,
          duration: 0.1,
          ease: "none",
          onUpdate: () => {
            animationRef.current.frame = Math.round(animationRef.current.frame);
            requestAnimationFrame(render);
          },
        });
      },
    });

    return () => { window.removeEventListener("resize", onResize); };
  }, { dependencies: [loaded], scope: containerRef });

  return (
    <div ref={containerRef} className="w-full h-full relative z-0 flex items-center justify-center bg-transparent">
      {!loaded && (
        <div className="absolute inset-0 z-50 flex flex-col items-center justify-center bg-transparent">
          <div className="w-8 h-8 border-4 border-brand border-t-transparent rounded-full animate-spin mb-3" />
          <p className="text-xs text-white/70 font-medium">Loading...</p>
        </div>
      )}
      <canvas ref={canvasRef} className="w-full h-full object-contain mix-blend-normal" />
    </div>
  );
}

// ─── MAIN EXPORT — same component for both mobile & desktop ───
// Canvas scroll animation now runs on ALL screen sizes.
export function HeroCanvas() {
  return <HeroAnimated />;
}
