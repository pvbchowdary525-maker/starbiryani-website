"use client";

import React, { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export const BIRYANI_BUILD = {
  path: "/frames/biryani-build/",
  prefix: "ezgif-frame-",
  extension: ".jpg",
  count: 118,
  padding: 3,
};

export const SPICE_BURST = {
  path: "/frames/spice-burst/",
  prefix: "ezgif-frame-",
  extension: ".jpg",
  count: 80,
  padding: 3,
};

export interface Panel {
  fromProgress: number;
  toProgress: number;
  eyebrow?: string;
  headline: string;
  body?: string;
  align: "left" | "right" | "center";
  stat?: {
    value: string;
    unit: string;
    label: string;
  };
}

export interface OverlayCaption {
  fromProgress: number;
  toProgress: number;
  text: string;
}

export interface FrameConfig {
  path: string;
  prefix: string;
  extension: string;
  count: number;
  padding: number;
}

interface FrameSequenceProps {
  config: FrameConfig;
  aspect: "portrait" | "landscape";
  scrub?: number;
  panels?: Panel[];
  overlayCaptions?: OverlayCaption[];
}

export default function FrameSequence({
  config,
  aspect,
  scrub = 2,
  panels = [],
  overlayCaptions = [],
}: FrameSequenceProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const panelRefs = useRef<(HTMLDivElement | null)[]>([]);
  const captionRefs = useRef<(HTMLDivElement | null)[]>([]);
  const vignetteRef = useRef<HTMLDivElement>(null);

  const [loaded, setLoaded] = useState(0);
  const [isMobile, setIsMobile] = useState(false);

  // Smoothstep function
  const smoothstep = (a: number, b: number, x: number) => {
    let t = Math.max(0, Math.min(1, (x - a) / (b - a)));
    return t * t * (3 - 2 * t);
  };

  useEffect(() => {
    let isMounted = true;
    const checkMobile = () => {
      if (isMounted) setIsMobile(window.innerWidth < 768);
    };
    checkMobile();
    let timeoutId: any;
    const handleResize = () => {
      clearTimeout(timeoutId);
      timeoutId = setTimeout(checkMobile, 150);
    };
    window.addEventListener("resize", handleResize);

    const { path, prefix, extension, count, padding } = config;
    const pad = (num: number) => num.toString().padStart(padding, "0");

    const loadImages = async () => {
      const srcs = Array.from({ length: count }, (_, i) => `${path}${prefix}${pad(i + 1)}${extension}`);
      
      let loadedCount = 0;

      const load = (src: string) => {
        const img = new Image();
        img.src = src;
        return img.decode().then(() => {
          if (isMounted) {
            loadedCount++;
            if (loadedCount % 5 === 0 || loadedCount === count) {
              setLoaded(Math.floor((loadedCount / count) * 100));
            }
          }
          return img;
        }).catch(() => {
          if (isMounted) {
             loadedCount++;
             if (loadedCount % 5 === 0 || loadedCount === count) {
                setLoaded(Math.floor((loadedCount / count) * 100));
             }
          }
          return img;
        });
      };

      const frames = await Promise.all(srcs.map(load));
      if (!isMounted) return;

      let bitmaps: ImageBitmap[] = [];
      try {
        bitmaps = await Promise.all(frames.map((img) => createImageBitmap(img)));
      } catch (e) {
        // Fallback if ImageBitmap fails
      }
      
      initScrollTrigger(bitmaps.length > 0 ? bitmaps : frames);
    };

    loadImages();

    return () => {
      isMounted = false;
      clearTimeout(timeoutId);
      window.removeEventListener("resize", handleResize);
      ScrollTrigger.getAll().forEach((t) => {
        if (t.vars.trigger === sectionRef.current) t.kill();
      });
    };
  }, [config]);

  const initScrollTrigger = (frames: (ImageBitmap | HTMLImageElement)[]) => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    let ctx: CanvasRenderingContext2D | OffscreenCanvasRenderingContext2D | null = null;
    let isOffscreen = false;
    
    if ('OffscreenCanvas' in window && 'transferControlToOffscreen' in canvas && !canvas.dataset.offscreen) {
        try {
            const offscreen = (canvas as any).transferControlToOffscreen();
            ctx = offscreen.getContext("2d") as OffscreenCanvasRenderingContext2D;
            canvas.dataset.offscreen = "true";
            isOffscreen = true;
        } catch (e) {
            ctx = canvas.getContext("2d");
        }
    } else {
        ctx = canvas.getContext("2d");
    }

    if (!ctx) return;

    const prevW = { current: 0 };
    const prevH = { current: 0 };
    const lastDrawnIndex = { current: -1 };

    const draw = (index: number) => {
      if (index === lastDrawnIndex.current) return;
      lastDrawnIndex.current = index;

      const img = frames[index];
      if (!img) return;

      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const w = canvas.clientWidth * dpr;
      const h = canvas.clientHeight * dpr;

      if (w !== prevW.current || h !== prevH.current) {
        if (isOffscreen && (ctx as any).canvas) {
           (ctx as any).canvas.width = w;
           (ctx as any).canvas.height = h;
        } else {
           canvas.width = w;
           canvas.height = h;
        }
        prevW.current = w;
        prevH.current = h;
      }

      ctx.clearRect(0, 0, w, h);

      const imgW = img.width;
      const imgH = img.height;
      if (!imgW || !imgH) return;

      const imgRatio = imgW / imgH;
      const canvasRatio = w / h;

      let drawWidth = w;
      let drawHeight = h;
      let drawX = 0;
      let drawY = 0;

      if (canvasRatio > imgRatio) {
        drawHeight = w / imgRatio;
        drawY = (h - drawHeight) / 2;
      } else {
        drawWidth = h * imgRatio;
        drawX = (w - drawWidth) / 2;
      }

      ctx.drawImage(img as CanvasImageSource, drawX, drawY, drawWidth, drawHeight);
    };

    draw(0);

    const onUpdate = (self: ScrollTrigger) => {
      const p = self.progress;
      
      const idx = Math.floor(p * (config.count - 1));
      draw(idx);

      if (panelRefs.current.length > 0) {
        let maxOpacity = 0;
        let activeAlign = 'center';

        panels.forEach((panel, i) => {
          const el = panelRefs.current[i];
          if (!el) return;
          const { fromProgress: from, toProgress: to, align } = panel;
          
          const opacity = smoothstep(from, from + 0.08, p) - smoothstep(to - 0.08, to, p);
          const clamped = Math.max(0, Math.min(1, opacity));
          
          if (clamped > maxOpacity) {
            maxOpacity = clamped;
            activeAlign = align;
          }

          el.style.opacity = clamped.toString();
          el.style.visibility = clamped < 0.01 ? "hidden" : "visible";
        });

        if (vignetteRef.current) {
          vignetteRef.current.style.opacity = (maxOpacity * 1).toString();
          let bg = 'transparent';
          if (activeAlign === 'left') bg = 'linear-gradient(to right, rgba(0,0,0,0.55) 0%, transparent 60%)';
          else if (activeAlign === 'right') bg = 'linear-gradient(to left, rgba(0,0,0,0.55) 0%, transparent 60%)';
          else if (activeAlign === 'center') bg = 'radial-gradient(circle at center, rgba(0,0,0,0.50) 0%, transparent 65%)';
          vignetteRef.current.style.background = bg;
        }
      }

      if (captionRefs.current.length > 0) {
        overlayCaptions.forEach((cap, i) => {
          const el = captionRefs.current[i];
          if (!el) return;
          const { fromProgress: from, toProgress: to } = cap;
          const opacity = smoothstep(from, from + 0.05, p) - smoothstep(to - 0.05, to, p);
          const clamped = Math.max(0, Math.min(1, opacity));
          
          el.style.opacity = clamped.toString();
          el.style.visibility = clamped < 0.01 ? "hidden" : "visible";
        });
      }
    };

    ScrollTrigger.create({
      trigger: sectionRef.current,
      start: "top top",
      end: () => `+=${scrub * window.innerHeight}`,
      pin: true,
      scrub: 0.5,
      anticipatePin: 1,
      invalidateOnRefresh: true,
      onUpdate,
      onLeave: () => {
        if (canvasRef.current) canvasRef.current.style.willChange = 'auto';
      },
      onEnterBack: () => {
        if (canvasRef.current) canvasRef.current.style.willChange = 'transform';
      },
    });

    let resizeTimeoutId: any;
    const handleResize = () => {
      clearTimeout(resizeTimeoutId);
      resizeTimeoutId = setTimeout(() => {
        prevW.current = 0;
        ScrollTrigger.refresh();
      }, 150);
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  };

  const getPanelStyle = (align: string) => {
    const base: React.CSSProperties = {
      position: "absolute",
      top: "50%",
      transform: "translateY(-50%) translateZ(0)",
      display: "flex",
      flexDirection: "column",
      gap: "12px",
      zIndex: 10,
      opacity: 0,
      visibility: "hidden",
    };
    if (align === "left") {
      return { ...base, left: "clamp(32px,6vw,96px)", maxWidth: "420px" };
    }
    if (align === "right") {
      return { ...base, right: "clamp(32px,6vw,96px)", maxWidth: "420px" };
    }
    return {
      ...base,
      left: "50%",
      transform: "translate(-50%, -50%) translateZ(0)",
      textAlign: "center" as const,
      maxWidth: "560px",
      alignItems: "center",
    };
  };

  return (
    <section ref={sectionRef} style={{ position: "relative", zIndex: 0 }}>
      <div
        ref={containerRef}
        style={{
          width: "100%",
          height: "100vh",
          height: "100dvh",
          backgroundColor: "var(--maroon-deep)",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <canvas
          ref={canvasRef}
          style={{
            width: "100%",
            height: "100%",
            display: "block",
            transform: "translateZ(0)",
          }}
        />

        {loaded < 100 && (
          <div
            style={{
              position: "absolute",
              inset: 0,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontFamily: "var(--font-caps)",
              fontSize: "11px",
              letterSpacing: "0.3em",
              color: "var(--cream)",
              zIndex: 20,
              backgroundColor: "var(--maroon-deep)",
            }}
          >
            LOADING {loaded}%
          </div>
        )}

        {!isMobile && loaded === 100 && (
          <>
            <div
              ref={vignetteRef}
              className="fs-vignette"
              style={{
                position: "absolute",
                inset: 0,
                zIndex: 5,
                pointerEvents: "none",
                opacity: 0,
                transform: "translateZ(0)",
              }}
            />
            {panels.map((panel, i) => (
              <div
                key={i}
                ref={(el) => {
                  panelRefs.current[i] = el;
                }}
                className="fs-panel"
                style={getPanelStyle(panel.align)}
              >
                {panel.eyebrow && (
                  <div
                    className="fs-eyebrow"
                    style={{
                      fontFamily: "var(--font-caps)",
                      fontSize: "10px",
                      letterSpacing: "0.32em",
                      color: "var(--saffron)",
                      textTransform: "uppercase",
                    }}
                  >
                    {panel.eyebrow}
                  </div>
                )}
                <h3
                  className="fs-headline"
                  style={{
                    fontFamily: "var(--font-display)",
                    fontStyle: "italic",
                    fontWeight: 300,
                    fontSize: "clamp(36px,5vw,64px)",
                    lineHeight: 1.0,
                    color: "var(--cream)",
                    textShadow: "0 4px 32px rgba(0,0,0,0.5)",
                    whiteSpace: "pre-line",
                    margin: 0,
                  }}
                >
                  {panel.headline}
                </h3>
                {panel.stat && (
                  <div className="fs-stat" style={{ display: "flex", alignItems: "baseline", gap: "8px", marginTop: "8px" }}>
                    <span
                      className="fs-stat-value"
                      style={{
                        fontFamily: "var(--font-display)",
                        fontStyle: "italic",
                        fontSize: "clamp(56px,8vw,96px)",
                        color: "var(--saffron)",
                        lineHeight: 1,
                        fontWeight: 300,
                      }}
                    >
                      {panel.stat.value}
                    </span>
                    <span
                      className="fs-stat-unit"
                      style={{
                        fontFamily: "var(--font-caps)",
                        fontSize: "14px",
                        letterSpacing: "0.22em",
                        color: "var(--saffron-glow)",
                        alignSelf: "flex-end",
                        paddingBottom: "8px",
                      }}
                    >
                      {panel.stat.unit}
                    </span>
                    <span
                      className="fs-stat-label"
                      style={{
                        fontFamily: "var(--font-body)",
                        fontSize: "11px",
                        color: "rgba(245,237,220,0.6)",
                        letterSpacing: "0.1em",
                        textTransform: "uppercase",
                        marginLeft: "4px",
                        alignSelf: "flex-end",
                        paddingBottom: "8px",
                      }}
                    >
                      {panel.stat.label}
                    </span>
                  </div>
                )}
                {panel.body && (
                  <p
                    className="fs-body"
                    style={{
                      fontFamily: "var(--font-body)",
                      fontSize: "13px",
                      lineHeight: 1.9,
                      color: "rgba(245,237,220,0.75)",
                      textTransform: "none",
                      marginTop: "8px",
                      maxWidth: "360px",
                      margin: "8px 0 0 0",
                    }}
                  >
                    {panel.body}
                  </p>
                )}
              </div>
            ))}
            {overlayCaptions.map((cap, i) => (
              <div
                key={`cap-${i}`}
                ref={(el) => {
                  captionRefs.current[i] = el;
                }}
                className="fs-caption"
                style={{
                  position: "absolute",
                  bottom: "48px",
                  width: "100%",
                  textAlign: "center",
                  zIndex: 11,
                  pointerEvents: "none",
                  fontFamily: "var(--font-display)",
                  fontStyle: "italic",
                  fontSize: "clamp(48px,6vw,96px)",
                  color: "var(--cream)",
                  textShadow: "0 4px 32px rgba(0,0,0,0.4)",
                  lineHeight: 1.1,
                  opacity: 0,
                  visibility: "hidden",
                  transform: "translateZ(0)",
                }}
              >
                {cap.text}
              </div>
            ))}
          </>
        )}
      </div>

      {isMobile && loaded === 100 && panels.length > 0 && (
        <div style={{ backgroundColor: "var(--maroon-deep)", padding: "48px 24px" }}>
          {panels.map((panel, i) => (
            <div
              key={`mob-${i}`}
              className="fs-panel"
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "12px",
                marginBottom: "48px",
                textAlign: panel.align === "center" ? "center" : "left",
                alignItems: panel.align === "center" ? "center" : "flex-start",
              }}
            >
              {panel.eyebrow && (
                <div
                  className="fs-eyebrow"
                  style={{
                    fontFamily: "var(--font-caps)",
                    fontSize: "10px",
                    letterSpacing: "0.32em",
                    color: "var(--saffron)",
                    textTransform: "uppercase",
                  }}
                >
                  {panel.eyebrow}
                </div>
              )}
              <h3
                className="fs-headline"
                style={{
                  fontFamily: "var(--font-display)",
                  fontStyle: "italic",
                  fontWeight: 300,
                  fontSize: "clamp(36px,5vw,64px)",
                  lineHeight: 1.0,
                  color: "var(--cream)",
                  margin: 0,
                }}
              >
                {panel.headline}
              </h3>
              {panel.stat && (
                <div className="fs-stat" style={{ display: "flex", alignItems: "baseline", gap: "8px", marginTop: "8px" }}>
                  <span
                    className="fs-stat-value"
                    style={{
                      fontFamily: "var(--font-display)",
                      fontStyle: "italic",
                      fontSize: "clamp(48px,8vw,96px)",
                      color: "var(--saffron)",
                      lineHeight: 1,
                      fontWeight: 300,
                    }}
                  >
                    {panel.stat.value}
                  </span>
                  <span
                    className="fs-stat-unit"
                    style={{
                      fontFamily: "var(--font-caps)",
                      fontSize: "12px",
                      letterSpacing: "0.22em",
                      color: "var(--saffron-glow)",
                      alignSelf: "flex-end",
                      paddingBottom: "8px",
                    }}
                  >
                    {panel.stat.unit}
                  </span>
                </div>
              )}
              {panel.body && (
                <p
                  className="fs-body"
                  style={{
                    fontFamily: "var(--font-body)",
                    fontSize: "13px",
                    lineHeight: 1.9,
                    color: "rgba(245,237,220,0.75)",
                    textTransform: "none",
                    margin: "8px 0 0 0",
                  }}
                >
                  {panel.body}
                </p>
              )}
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
