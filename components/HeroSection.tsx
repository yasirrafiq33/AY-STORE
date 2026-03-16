"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import Image from "next/image";
import { Button } from "@/components/ui/button";

// ── Vibrant per-item backgrounds ──────────────────────────────────────────────
const BG_THEMES = [
  // Dinner Plate — Deep Crimson
  "radial-gradient(ellipse 80% 90% at 40% 55%, #7A1800 0%, #2E0800 45%, #0F0200 100%)",
  // Tea Cup — Deep Ember
  "radial-gradient(ellipse 80% 90% at 40% 55%, #A03500 0%, #3D1000 45%, #0F0300 100%)",
  // Serving Bowl — Deep Forest
  "radial-gradient(ellipse 80% 90% at 40% 55%, #2A4800 0%, #101C00 45%, #040600 100%)",
  // Wine Glass — Deep Plum
  "radial-gradient(ellipse 80% 90% at 40% 55%, #8B0040 0%, #380018 45%, #120006 100%)",
  // Teapot — Deep Copper
  "radial-gradient(ellipse 80% 90% at 40% 55%, #9B4A00 0%, #3D1800 45%, #100600 100%)",
];

const ACCENT_COLS = ["#E05045", "#E87040", "#8CBF40", "#E040A0", "#E08040"];
const ITEM_NAMES  = ["DINNER PLATE", "TEA CUP", "SERVING BOWL", "WINE GLASS", "TEAPOT"];
const CYCLE_SEC   = 9;

// ── Helpers ───────────────────────────────────────────────────────────────────
function easeOut(t: number) { return 1 - Math.pow(1 - t, 3); }
function bounce(t: number) {
  const n = 7.5625, d = 2.75;
  if (t < 1/d)  return n*t*t;
  if (t < 2/d)  { t -= 1.5/d;  return n*t*t + 0.75; }
  if (t < 2.5/d){ t -= 2.25/d; return n*t*t + 0.9375; }
  t -= 2.625/d; return n*t*t + 0.984375;
}

// ── Crockery drawers (ported) ─────────────────────────────────────────────────
type Drawer = (ctx: CanvasRenderingContext2D, cx: number, cy: number, s: number, alpha: number, col: string) => void;

const drawPlate: Drawer = (ctx, cx, cy, r, alpha, col) => {
  ctx.save(); ctx.globalAlpha = alpha;
  [[r, 0.06], [r*0.82, 0.025], [r*0.55, 0.015]].forEach(([rad, lw], i) => {
    ctx.beginPath(); ctx.arc(cx, cy, rad, 0, Math.PI*2);
    ctx.strokeStyle = col; ctx.lineWidth = lw as number;
    ctx.globalAlpha = alpha * [1, 0.5, 0.3][i]; ctx.stroke();
  });
  ctx.globalAlpha = alpha * 0.65;
  for (let i = 0; i < 12; i++) {
    const a = (i/12)*Math.PI*2;
    ctx.beginPath(); ctx.arc(cx + r*0.91*Math.cos(a), cy + r*0.91*Math.sin(a), r*0.028, 0, Math.PI*2);
    ctx.fillStyle = col; ctx.fill();
  }
  ctx.restore();
};

const drawTeaCup: Drawer = (ctx, cx, cy, s, alpha, col) => {
  ctx.save(); ctx.globalAlpha = alpha; ctx.strokeStyle = col;
  ctx.fillStyle = "rgba(201,147,58,0.07)"; ctx.lineWidth = s*0.042;
  ctx.beginPath();
  ctx.moveTo(cx-s*0.5, cy-s*0.4);
  ctx.quadraticCurveTo(cx-s*0.55, cy+s*0.5, cx-s*0.35, cy+s*0.55);
  ctx.lineTo(cx+s*0.35, cy+s*0.55);
  ctx.quadraticCurveTo(cx+s*0.55, cy+s*0.5, cx+s*0.5, cy-s*0.4);
  ctx.closePath(); ctx.stroke(); ctx.fill();
  ctx.beginPath();
  ctx.moveTo(cx+s*0.48, cy-s*0.15);
  ctx.quadraticCurveTo(cx+s*0.92, cy-s*0.1, cx+s*0.92, cy+s*0.2);
  ctx.quadraticCurveTo(cx+s*0.92, cy+s*0.45, cx+s*0.48, cy+s*0.35);
  ctx.stroke();
  ctx.beginPath(); ctx.ellipse(cx, cy+s*0.65, s*0.65, s*0.12, 0, 0, Math.PI*2); ctx.stroke();
  ctx.lineWidth = s*0.025; ctx.globalAlpha = alpha*0.35;
  [-1,0,1].forEach(i => {
    const sx = cx + i*s*0.15;
    ctx.beginPath(); ctx.moveTo(sx, cy-s*0.42);
    ctx.quadraticCurveTo(sx+s*0.08, cy-s*0.65, sx, cy-s*0.88); ctx.stroke();
  });
  ctx.restore();
};

const drawBowl: Drawer = (ctx, cx, cy, s, alpha, col) => {
  ctx.save(); ctx.globalAlpha = alpha; ctx.strokeStyle = col;
  ctx.lineWidth = s*0.042; ctx.fillStyle = "rgba(201,147,58,0.06)";
  ctx.beginPath();
  ctx.moveTo(cx-s, cy);
  ctx.quadraticCurveTo(cx-s, cy+s*0.9, cx, cy+s*0.9);
  ctx.quadraticCurveTo(cx+s, cy+s*0.9, cx+s, cy);
  ctx.stroke(); ctx.fill();
  ctx.beginPath(); ctx.ellipse(cx, cy, s, s*0.18, 0, 0, Math.PI*2); ctx.stroke();
  ctx.beginPath(); ctx.ellipse(cx, cy+s*0.82, s*0.32, s*0.065, 0, 0, Math.PI*2);
  ctx.lineWidth = s*0.02; ctx.stroke();
  ctx.globalAlpha = alpha*0.5;
  for (let i = 0; i < 8; i++) {
    const a = (i/8)*Math.PI*2;
    ctx.beginPath(); ctx.arc(cx+s*Math.cos(a), cy+s*0.18*Math.sin(a), s*0.032, 0, Math.PI*2);
    ctx.fillStyle = col; ctx.fill();
  }
  ctx.restore();
};

const drawGlass: Drawer = (ctx, cx, cy, s, alpha, col) => {
  ctx.save(); ctx.globalAlpha = alpha; ctx.strokeStyle = col;
  ctx.lineWidth = s*0.038; ctx.fillStyle = "rgba(201,147,58,0.05)";
  ctx.beginPath();
  ctx.moveTo(cx-s*0.42, cy-s*0.9);
  ctx.quadraticCurveTo(cx-s*0.5, cy-s*0.3, cx-s*0.15, cy+s*0.05);
  ctx.lineTo(cx-s*0.06, cy+s*0.55);
  ctx.lineTo(cx+s*0.06, cy+s*0.55);
  ctx.lineTo(cx+s*0.15, cy+s*0.05);
  ctx.quadraticCurveTo(cx+s*0.5, cy-s*0.3, cx+s*0.42, cy-s*0.9);
  ctx.closePath(); ctx.stroke(); ctx.fill();
  ctx.beginPath(); ctx.ellipse(cx, cy-s*0.9,  s*0.42, s*0.08, 0, 0, Math.PI*2); ctx.stroke();
  ctx.beginPath(); ctx.ellipse(cx, cy+s*0.62, s*0.32, s*0.06, 0, 0, Math.PI*2); ctx.stroke();
  ctx.globalAlpha = alpha*0.2; ctx.lineWidth = s*0.02;
  ctx.beginPath(); ctx.moveTo(cx-s*0.3, cy-s*0.75); ctx.lineTo(cx-s*0.2, cy-s*0.15); ctx.stroke();
  ctx.restore();
};

const drawTeapot: Drawer = (ctx, cx, cy, s, alpha, col) => {
  ctx.save(); ctx.globalAlpha = alpha; ctx.strokeStyle = col;
  ctx.lineWidth = s*0.042; ctx.fillStyle = "rgba(201,147,58,0.07)";
  ctx.beginPath(); ctx.ellipse(cx, cy, s*0.75, s*0.6, 0, 0, Math.PI*2); ctx.stroke(); ctx.fill();
  ctx.beginPath(); ctx.moveTo(cx+s*0.72, cy-s*0.2);
  ctx.quadraticCurveTo(cx+s*1.3, cy-s*0.5, cx+s*1.1, cy-s*0.75); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(cx-s*0.7, cy-s*0.25);
  ctx.quadraticCurveTo(cx-s*1.3, cy-s*0.1, cx-s*1.3, cy+s*0.2);
  ctx.quadraticCurveTo(cx-s*1.3, cy+s*0.5, cx-s*0.7, cy+s*0.3); ctx.stroke();
  ctx.beginPath(); ctx.ellipse(cx, cy-s*0.6, s*0.35, s*0.1, 0, 0, Math.PI*2); ctx.stroke();
  ctx.beginPath(); ctx.arc(cx, cy-s*0.78, s*0.1, 0, Math.PI*2); ctx.fill(); ctx.stroke();
  ctx.globalAlpha = alpha*0.35; ctx.lineWidth = s*0.02;
  ctx.beginPath(); ctx.ellipse(cx, cy, s*0.75, s*0.6, 0, -0.4, 0.4); ctx.stroke();
  ctx.restore();
};

const DRAWERS: Drawer[] = [drawPlate, drawTeaCup, drawBowl, drawGlass, drawTeapot];

interface Particle { x:number; y:number; vx:number; vy:number; r:number; a:number; c:string; }

// ── Component ─────────────────────────────────────────────────────────────────
export default function HeroSection() {
  const canvasRef  = useRef<HTMLCanvasElement>(null);
  const animRef    = useRef<number | null>(null);
  const tRef       = useRef(0);
  const lastRef    = useRef<number | null>(null);
  const dotsRef    = useRef<Particle[]>([]);

  // BG wipe state
  // prevIdx = currently visible (base layer stays here until wipe ends)
  // nextIdx = incoming color (slides in via animation)
  const [prevIdx,    setPrevIdx]    = useState(0);
  const [nextIdx,    setNextIdx]    = useState<number | null>(null);
  const [wipeKey,    setWipeKey]    = useState(0);
  const [wipeDir,    setWipeDir]    = useState<"ltr" | "rtl">("ltr");
  const [accentIdx,  setAccentIdx]  = useState(0);
  const curIdxRef  = useRef(0);
  const wipeDirRef = useRef<"ltr"|"rtl">("ltr");

  const advance = useCallback(() => {
    const next = (curIdxRef.current + 1) % BG_THEMES.length;
    const dir  = wipeDirRef.current === "ltr" ? "rtl" : "ltr";
    curIdxRef.current  = next;
    wipeDirRef.current = dir;
    // DON'T update prevIdx yet — wipe brings new color over the old one
    setNextIdx(next);
    setAccentIdx(next);
    setWipeDir(dir);
    setWipeKey(k => k + 1);
    // Broadcast accent to whole page via CSS custom property
    document.documentElement.style.setProperty("--hero-accent", ACCENT_COLS[next]);
  }, []);

  const onWipeEnd = useCallback(() => {
    // Once animation finishes, base layer takes over new color
    setPrevIdx(curIdxRef.current);
    setNextIdx(null);
  }, []);

  // Init CSS custom property + sync background wipe with canvas cycle
  useEffect(() => {
    document.documentElement.style.setProperty("--hero-accent", ACCENT_COLS[0]);
    const id = setInterval(advance, CYCLE_SEC * 1000);
    return () => clearInterval(id);
  }, [advance]);

  // Canvas animation (particles + crockery only — no bg fill)
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const resize = () => {
      canvas.width  = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
      dotsRef.current = Array.from({ length: 28 }, () => ({
        x: Math.random() * canvas.width, y: Math.random() * canvas.height,
        vx: (Math.random()-0.5)*0.35, vy: (Math.random()-0.5)*0.28,
        r: Math.random()*1.6+0.3,
        a: Math.random()*0.4+0.08,
        c: ["#C9933A","#F5E6C8","#E8A84A","#D4824A","#FFFFFF"][Math.floor(Math.random()*5)],
      }));
    };
    resize();
    window.addEventListener("resize", resize);

    function draw(t: number) {
      const ctx = canvas!.getContext("2d");
      if (!ctx) return;
      const W = canvas!.width, H = canvas!.height;
      ctx.clearRect(0, 0, W, H);

      const ci   = Math.floor((t / CYCLE_SEC) % 5);
      const ph   = (t / CYCLE_SEC) % 1;
      const col  = ACCENT_COLS[ci];

      // Floating particles
      dotsRef.current.forEach(p => {
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0) p.x = W; if (p.x > W) p.x = 0;
        if (p.y < 0) p.y = H; if (p.y > H) p.y = 0;
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI*2);
        ctx.fillStyle = p.c;
        ctx.globalAlpha = p.a * (0.5 + 0.5*Math.sin(t*1.8 + p.x*0.01));
        ctx.fill();
      });
      ctx.globalAlpha = 1;

      // Crockery item
      const isMobile = W < 700;
      const cx = isMobile ? W*0.5 : W*0.72;
      const cy = isMobile ? H*0.34 : H*0.48;
      const sz = Math.min(W*0.13, H*0.22, 90);

      // Subtle rings
      [1.6, 2.1].forEach((m, i) => {
        ctx.save(); ctx.beginPath(); ctx.arc(cx, cy, sz*m, 0, Math.PI*2);
        ctx.strokeStyle = col; ctx.lineWidth = 0.5; ctx.globalAlpha = [0.1, 0.055][i]; ctx.stroke(); ctx.restore();
      });

      let alpha=1, iy=cy, sc=1;

      if (ph < 0.15) {
        const p = ph/0.15;
        iy = cy - H*0.58*(1 - bounce(p));
        alpha = easeOut(p); sc = 0.7 + 0.3*easeOut(p);
      } else if (ph < 0.72) {
        const p = (ph-0.15)/0.57;
        iy = cy + Math.sin(p*Math.PI*2)*5;
        sc = 1 + Math.sin(p*Math.PI*2)*0.015;
      } else if (ph < 0.86) {
        const p = (ph-0.72)/0.14;
        sc = 1 + p*0.38; alpha = 1 - easeOut(p);
        // Shatter fragments
        for (let i = 0; i < 14; i++) {
          const a = (i/14)*Math.PI*2;
          const dist = p * sz * 1.35;
          const fx = cx + Math.cos(a)*dist, fy = cy + Math.sin(a)*dist;
          const fs = sz*0.16*(1-p);
          ctx.save(); ctx.globalAlpha = (1-p)*0.9;
          ctx.beginPath();
          ctx.moveTo(fx, fy-fs); ctx.lineTo(fx+fs*0.6, fy);
          ctx.lineTo(fx, fy+fs); ctx.lineTo(fx-fs*0.6, fy);
          ctx.closePath();
          ctx.fillStyle = i%2===0 ? col : "#F5E6C8"; ctx.fill();
          ctx.restore();
        }
      } else {
        const p = (ph-0.86)/0.14;
        const ni  = (ci+1)%5;
        const ry  = cy + H*0.36*(1-easeOut(p));
        ctx.save(); ctx.globalAlpha = easeOut(p);
        ctx.translate(cx,ry); ctx.scale(0.7+0.3*easeOut(p), 0.7+0.3*easeOut(p)); ctx.translate(-cx,-ry);
        DRAWERS[ni](ctx, cx, ry, sz, 1, ACCENT_COLS[ni]);
        ctx.restore();
        alpha = 0;
      }

      if (alpha > 0.01) {
        ctx.save();
        ctx.translate(cx,iy); ctx.scale(sc,sc); ctx.translate(-cx,-iy);
        DRAWERS[ci](ctx, cx, iy, sz, alpha, col);
        ctx.restore();
      }

      // Label + dots
      const lsz = Math.max(9, W*0.011);
      ctx.save();
      ctx.font = `300 ${lsz}px 'DM Sans', sans-serif`;
      ctx.fillStyle = col; ctx.textAlign = "center"; ctx.globalAlpha = 0.5;
      ctx.fillText(ITEM_NAMES[ci], cx, cy + sz*1.85 + 14);
      ctx.restore();

      const ds = 16;
      const dx0 = cx - (4*ds)/2;
      for (let i = 0; i < 5; i++) {
        const px = dx0 + i*ds, py = cy + sz*1.85 + 36;
        ctx.beginPath();
        if (i === ci) ctx.roundRect(px, py-3, ds-2, 6, 3);
        else ctx.arc(px+3, py, 3, 0, Math.PI*2);
        ctx.fillStyle = col;
        ctx.globalAlpha = i === ci ? 1 : 0.22;
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      // Notification pop (desktop only)
      if (!isMobile) {
        const nc = 4.2, np = (t%nc)/nc;
        if (np < 0.75) {
          const na = np < 0.12 ? np/0.12 : np > 0.63 ? 1-(np-0.63)/0.12 : 1;
          const nx = W*0.54, ny = H*0.74, nw = 218, nh = 46;
          ctx.save(); ctx.globalAlpha = na*0.95;
          ctx.beginPath();
          if (ctx.roundRect) ctx.roundRect(nx, ny, nw, nh, 10);
          else ctx.rect(nx, ny, nw, nh);
          ctx.fillStyle = "rgba(0,0,0,0.55)"; ctx.fill();
          ctx.strokeStyle = col; ctx.lineWidth = 0.8; ctx.globalAlpha = na*0.6; ctx.stroke();
          ctx.beginPath(); ctx.arc(nx+16, ny+23, 5, 0, Math.PI*2);
          ctx.fillStyle = "#25D366"; ctx.globalAlpha = na; ctx.fill();
          ctx.font = `500 11px 'DM Sans', sans-serif`;
          ctx.fillStyle = "#FAF7F2"; ctx.textAlign = "left"; ctx.globalAlpha = na;
          ctx.fillText("New order received!", nx+30, ny+20);
          ctx.font = `300 9.5px 'DM Sans', sans-serif`;
          ctx.fillStyle = col; ctx.globalAlpha = na*0.75;
          ctx.fillText("Dinner Set · Lahore · COD", nx+30, ny+34);
          ctx.restore();
        }
      }
    }

    function loop(ts: number) {
      if (lastRef.current === null) lastRef.current = ts;
      tRef.current += (ts - lastRef.current) / 1000;
      lastRef.current = ts;
      draw(tRef.current);
      animRef.current = requestAnimationFrame(loop);
    }
    animRef.current = requestAnimationFrame(loop);
    return () => {
      window.removeEventListener("resize", resize);
      if (animRef.current) cancelAnimationFrame(animRef.current);
    };
  }, []);

  const accentCol = ACCENT_COLS[accentIdx];

  const bgLayerStyle = {
    position: "absolute" as const,
    inset: 0,
  };

  return (
    <section id="home" className="relative min-h-screen overflow-hidden" style={{ background: "#0C0200" }}>
      {/* ── Layered vibrant backgrounds ───────────────────────────── */}
      {/* Base layer — stays on OLD color until wipe completes */}
      <div style={{ ...bgLayerStyle, background: BG_THEMES[prevIdx] }} />
      {/* Wipe layer — slides in with NEW color */}
      {nextIdx !== null && (
        <div
          key={wipeKey}
          onAnimationEnd={onWipeEnd}
          style={{
            ...bgLayerStyle,
            background: BG_THEMES[nextIdx],
            animation: `${wipeDir === "ltr" ? "heroSlideFromRight" : "heroSlideFromLeft"} 2.2s cubic-bezier(0.76, 0, 0.24, 1) forwards`,
          }}
        />
      )}
      {/* Dark vignette overlay */}
      <div
        style={{
          ...bgLayerStyle,
          background: "radial-gradient(ellipse 100% 100% at 50% 50%, transparent 40%, rgba(0,0,0,0.55) 100%)",
          pointerEvents: "none",
        }}
      />

      {/* Canvas — particles + crockery */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" style={{ display: "block" }} />

      {/* Content */}
      <div className="relative z-10 flex min-h-screen items-center">
        <div className="w-full max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 pt-24 pb-16">
          <div className="flex flex-col md:flex-row items-center md:items-start gap-8 md:gap-0">

            {/* ── Brand identity card (left 52%) ───────────────────── */}
            <div className="w-full md:w-[52%] flex flex-col items-center md:items-start text-center md:text-left">

              {/* Logo lock-up */}
              <div
                className="flex items-center gap-4 mb-8 fade-in"
                style={{ animationDelay: "0.1s", opacity: 0 }}
              >
                <div className="relative flex-shrink-0">
                  {/* Subtle gold ring */}
                  <div
                    className="absolute -inset-1.5 rounded-full opacity-50"
                    style={{ border: `1px solid ${accentCol}` }}
                  />
                  <Image
                    src="/logo-dark.png"
                    alt="AY Crockery"
                    width={56}
                    height={56}
                    className="rounded-full relative"
                    priority
                  />
                </div>
                <div>
                  <div
                    style={{ fontFamily: "var(--font-roboto)", letterSpacing: "-0.01em" }}
                    className="text-[#FAF7F2] font-bold text-2xl leading-tight"
                  >
                    AY Crockery
                  </div>
                  <div
                    style={{ fontFamily: "var(--font-roboto)" }}
                    className="text-[#C9933A] text-[11px] font-medium tracking-[0.2em] uppercase mt-0.5"
                  >
                    Premium Collection
                  </div>
                </div>
              </div>

              {/* Badge */}
              <div
                className="fade-in inline-flex items-center gap-2 px-4 py-1.5 rounded-full border text-[10px] font-medium tracking-widest uppercase mb-5"
                style={{
                  borderColor: `${accentCol}50`,
                  backgroundColor: `${accentCol}18`,
                  color: accentCol,
                  animationDelay: "0.25s", opacity: 0,
                  transition: "color 1.5s ease, border-color 1.5s ease, background-color 1.5s ease",
                }}
              >
                Pakistan&apos;s Premium Crockery Brand
              </div>

              {/* Heading */}
              <h1
                className="fade-in mb-4"
                style={{
                  fontFamily: "var(--font-roboto)",
                  fontSize: "clamp(2.2rem, 5vw, 4rem)",
                  fontWeight: 700,
                  color: "#FAF7F2",
                  lineHeight: 1.1,
                  animationDelay: "0.4s", opacity: 0,
                }}
              >
                Where Every Table
                <br />
                <span className="shimmer-text">Tells a Story</span>
              </h1>

              {/* Subtitle */}
              <p
                className="fade-in mb-7 max-w-md text-[#FAF7F2]/60 leading-relaxed"
                style={{
                  fontFamily: "var(--font-roboto)",
                  fontSize: "clamp(1rem, 1.5vw, 1.2rem)",
                  fontStyle: "italic",
                  animationDelay: "0.55s", opacity: 0,
                }}
              >
                Premium crockery for homes, restaurants &amp; events across Pakistan
              </p>

              {/* Feature pills */}
              <div
                className="fade-in flex flex-wrap justify-center md:justify-start gap-2 mb-8"
                style={{ animationDelay: "0.65s", opacity: 0 }}
              >
                {["Retail & Wholesale", "COD Available", "All Across Pakistan"].map((pill) => (
                  <span
                    key={pill}
                    className="px-3.5 py-1.5 rounded-full text-xs border font-medium"
                    style={{
                      borderColor: `${accentCol}45`,
                      color: accentCol,
                      backgroundColor: `${accentCol}12`,
                      transition: "color 1.5s ease, border-color 1.5s ease, background-color 1.5s ease",
                    }}
                  >
                    {pill}
                  </span>
                ))}
              </div>

              {/* CTAs */}
              <div
                className="fade-in flex flex-col sm:flex-row gap-3 w-full sm:w-auto"
                style={{ animationDelay: "0.78s", opacity: 0 }}
              >
                <Button
                  onClick={() => document.querySelector("#products")?.scrollIntoView({ behavior: "smooth" })}
                  className="font-semibold px-9 py-3.5 rounded-full text-sm min-h-[46px] transition-all duration-200 hover:shadow-xl hover:scale-[1.03]"
                  style={{ backgroundColor: accentCol, color: "#0A0008", transition: "background-color 1.5s ease, color 1.5s ease" }}
                >
                  Shop Now
                </Button>
                <Button
                  onClick={() => document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" })}
                  variant="outline"
                  className="font-semibold px-9 py-3.5 rounded-full text-sm min-h-[46px] bg-transparent transition-all duration-200 hover:scale-[1.03]"
                  style={{
                    borderColor: `${accentCol}80`,
                    color: accentCol,
                    transition: "color 1.5s ease, border-color 1.5s ease",
                  }}
                >
                  Wholesale Enquiry
                </Button>
              </div>

              <div
                className="fade-in mt-6 text-[10px] tracking-widest uppercase"
                style={{ color: `${accentCol}40`, animationDelay: "0.92s", opacity: 0 }}
              >
                Order on WhatsApp &nbsp;·&nbsp; DM for wholesale pricing
              </div>
            </div>

            {/* Right spacer — canvas handles crockery here */}
            <div className="hidden md:block md:w-[48%]" />
          </div>
        </div>
      </div>

      {/* Scroll cue */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 opacity-30 pointer-events-none">
        <div className="w-px h-10 animate-pulse" style={{ backgroundColor: accentCol }} />
        <div className="text-[9px] tracking-widest uppercase" style={{ color: accentCol }}>Scroll</div>
      </div>
    </section>
  );
}
