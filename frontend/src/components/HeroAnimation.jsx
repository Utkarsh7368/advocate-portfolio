import React, { useEffect, useRef, useState } from 'react';

// ─── PHYSICS & RENDERING CONFIG ───────────────────────────────────────────────
const TOTAL_FRAMES   = 40;
const SPRING_K       = 0.024;   // spring tension — lower = softer, more cinematic
const DAMPING        = 0.88;    // higher = less micro-oscillation near rest → no flicker
const TARGET_SMOOTH  = 0.075;   // 1st-stage scroll softening (pre-spring)
const MAX_VELOCITY   = 1.8;     // clamp velocity to prevent overshoot on fast scroll
const ZOOM_MIN       = 1.0;
const ZOOM_MAX       = 1.09;    // subtle pull-in zoom over full animation
const PARTICLE_COUNT = 80;
const SCROLL_HEIGHT  = '600vh'; // spread frames over more scroll distance
// ─────────────────────────────────────────────────────────────────────────────

/** Smooth cubic ease: makes the blend feel more "physical" near frame boundaries */
const cubicEase = t => t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

/** Tiny star particle */
class Particle {
  constructor(pw, ph) { this.reset(pw, ph); }
  reset(pw, ph) {
    this.pw = pw; this.ph = ph;
    this.x  = Math.random() * pw;
    this.y  = Math.random() * ph;
    this.r  = Math.random() * 1.3 + 0.25;
    this.alpha    = Math.random() * 0.4 + 0.07;
    this.dx       = (Math.random() - 0.5) * 0.15;
    this.dy       = (Math.random() - 0.5) * 0.15;
    this.pulse    = Math.random() * Math.PI * 2;
    this.pulseSpd = 0.007 + Math.random() * 0.01;
    this.isGold   = Math.random() < 0.14;
  }
  draw(ctx) {
    this.pulse += this.pulseSpd;
    const a = this.alpha * (0.55 + 0.45 * Math.sin(this.pulse));
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
    ctx.fillStyle = this.isGold ? `rgba(197,160,89,${a})` : `rgba(255,255,255,${a})`;
    ctx.fill();
    this.x += this.dx; this.y += this.dy;
    if (this.x < 0 || this.x > this.pw || this.y < 0 || this.y > this.ph)
      this.reset(this.pw, this.ph);
  }
}

/**
 * Draw a single frame, cover-fit, centered, with zoom applied.
 * Accepts an optional globalAlpha override so caller controls blending.
 */
function drawFrame(ctx, img, pw, ph, navbarPx, zoom, alpha = 1) {
  if (!img || img.naturalWidth === 0) return;
  const imgRatio    = img.naturalWidth / img.naturalHeight;
  const canvasRatio = pw / ph;
  let dw, dh;
  if (canvasRatio > imgRatio) { dw = pw * zoom; dh = (pw / imgRatio) * zoom; }
  else                        { dh = ph * zoom; dw = (ph * imgRatio) * zoom; }
  const ox = (pw - dw) / 2;
  const oy = (ph - dh) / 2 + navbarPx * 1.2;
  ctx.globalAlpha = alpha;
  ctx.drawImage(img, ox, oy, dw, dh);
  ctx.globalAlpha = 1;
}

/**
 * Paint a subtle radial glow behind/around the character — adds
 * cinematic depth and makes the figure "pop" off the dark background.
 */
function drawCharacterGlow(ctx, pw, ph, navbarPx, progress) {
  const cx = pw * 0.62;                     // center-right, where character stands
  const cy = ph * 0.48 + navbarPx * 0.6;
  const r  = Math.min(pw, ph) * 0.42;
  const intensity = 0.09 + progress * 0.06; // glow grows slightly as we scroll
  const grd = ctx.createRadialGradient(cx, cy, 0, cx, cy, r);
  grd.addColorStop(0,   `rgba(197,160,89,${intensity})`);
  grd.addColorStop(0.45, `rgba(197,160,89,${intensity * 0.25})`);
  grd.addColorStop(1,   'rgba(197,160,89,0)');
  ctx.fillStyle = grd;
  ctx.fillRect(0, 0, pw, ph);
}

// ─────────────────────────────────────────────────────────────────────────────

const HeroAnimation = () => {
  const containerRef  = useRef(null);
  const canvasRef     = useRef(null);
  const textRef       = useRef(null);       // mutated directly; avoids React re-render
  const imagesRef     = useRef([]);
  const particlesRef  = useRef([]);
  const dprRef        = useRef(window.devicePixelRatio || 1);

  // All animation state in refs — zero React re-renders inside rAF
  const currentFrameRef = useRef(0);
  const velocityRef     = useRef(0);
  const rawTargetRef    = useRef(0);
  const smoothedRef     = useRef(0);
  const rafRef          = useRef(null);

  const [loadProgress, setLoadProgress] = useState(0);
  const [isLoaded, setIsLoaded]         = useState(false);

  // ── 1. Preload ─────────────────────────────────────────────────────────────
  useEffect(() => {
    let done = 0;
    imagesRef.current = [];
    for (let i = 1; i <= TOTAL_FRAMES; i++) {
      const img = new Image();
      img.src      = `/frames/ezgif-frame-${String(i).padStart(3, '0')}.jpg`;
      img.decoding = 'async';
      const cb = () => {
        done++;
        setLoadProgress(Math.round((done / TOTAL_FRAMES) * 100));
        if (done === TOTAL_FRAMES) setIsLoaded(true);
      };
      img.onload = cb; img.onerror = cb;
      imagesRef.current.push(img);
    }
  }, []);

  // ── 2. Scroll → raw target (no rendering) ─────────────────────────────────
  useEffect(() => {
    if (!isLoaded) return;
    const onScroll = () => {
      const el = containerRef.current;
      if (!el) return;
      const rect      = el.getBoundingClientRect();
      const scrolled  = -rect.top;
      const maxScroll = rect.height - window.innerHeight;
      const frac      = Math.max(0, Math.min(1, scrolled / maxScroll));
      rawTargetRef.current = frac * (TOTAL_FRAMES - 1);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, [isLoaded]);

  // ── 3. rAF render loop ────────────────────────────────────────────────────
  useEffect(() => {
    if (!isLoaded) return;
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d', { alpha: true, willReadFrequently: false });

    const resize = () => {
      const dpr = window.devicePixelRatio || 1;
      dprRef.current = dpr;
      const W = window.innerWidth, H = window.innerHeight;
      canvas.width  = W * dpr; canvas.height = H * dpr;
      canvas.style.width  = `${W}px`; canvas.style.height = `${H}px`;
      particlesRef.current = Array.from(
        { length: PARTICLE_COUNT }, () => new Particle(canvas.width, canvas.height)
      );
    };

    const render = () => {
      // ── Stage 1: soften raw scroll input ──
      smoothedRef.current += (rawTargetRef.current - smoothedRef.current) * TARGET_SMOOTH;

      // ── Stage 2: spring physics with velocity clamping ──
      velocityRef.current += (smoothedRef.current - currentFrameRef.current) * SPRING_K;
      velocityRef.current  = Math.max(-MAX_VELOCITY, Math.min(MAX_VELOCITY, velocityRef.current));
      velocityRef.current *= DAMPING;
      currentFrameRef.current += velocityRef.current;

      // Clamp to valid range
      const exact    = Math.max(0, Math.min(TOTAL_FRAMES - 1, currentFrameRef.current));
      const floor    = Math.floor(exact);
      const ceil     = Math.min(TOTAL_FRAMES - 1, floor + 1);
      const rawBlend = exact - floor;
      // Apply cubic easing to the blend factor — smoother crossfade near boundaries
      const blend    = cubicEase(rawBlend);
      const progress = exact / (TOTAL_FRAMES - 1);   // 0 → 1
      const zoom     = ZOOM_MIN + (ZOOM_MAX - ZOOM_MIN) * progress;

      const PW = canvas.width, PH = canvas.height;
      const navbarPx = 80 * dprRef.current;

      // Pre-configure context for maximum image quality
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = 'high';

      // ── Clear / background ──
      ctx.clearRect(0, 0, PW, PH);

      // ── Star particles ──
      particlesRef.current.forEach(p => p.draw(ctx));

      // ── Cinematic character glow (behind the figure) ──
      drawCharacterGlow(ctx, PW, PH, navbarPx, progress);

      // ── Frame A at full opacity (always solid — no flicker against glow) ──
      const imgA = imagesRef.current[floor];
      if (imgA && imgA.naturalWidth > 0) {
        ctx.imageSmoothingEnabled = true;
        ctx.imageSmoothingQuality = 'high';
        drawFrame(ctx, imgA, PW, PH, navbarPx, zoom, 1);
      }

      // ── Frame B cross-faded on top using cubic-eased blend alpha ──
      if (blend > 0.004 && ceil !== floor) {
        const imgB = imagesRef.current[ceil];
        if (imgB && imgB.naturalWidth > 0) {
          ctx.imageSmoothingEnabled = true;
          ctx.imageSmoothingQuality = 'high';
          drawFrame(ctx, imgB, PW, PH, navbarPx, zoom, blend);
        }
      }

      // ── Text parallax: direct DOM mutation (no re-render) ──
      if (textRef.current) {
        // Slightly ease the text parallax too for extra polish
        const ty = progress * -42;
        const op = Math.max(0, 1 - progress * 1.6); // fade text out mid-scroll
        textRef.current.style.transform = `translateY(${ty}px)`;
        textRef.current.style.opacity   = op;
      }

      rafRef.current = requestAnimationFrame(render);
    };

    window.addEventListener('resize', resize);
    resize();
    rafRef.current = requestAnimationFrame(render);
    return () => { cancelAnimationFrame(rafRef.current); window.removeEventListener('resize', resize); };
  }, [isLoaded]);

  // ── Parallax mouse tracking ──────────────────────────────────────────────
  const bgRef = useRef(null);
  const mouseRef = useRef({ x: 0, y: 0 });
  const rafMouseRef = useRef(null);

  useEffect(() => {
    const onMouseMove = (e) => {
      const nx = (e.clientX / window.innerWidth  - 0.5) * 2;  // -1 to 1
      const ny = (e.clientY / window.innerHeight - 0.5) * 2;  // -1 to 1
      mouseRef.current = { x: nx, y: ny };
    };
    window.addEventListener('mousemove', onMouseMove, { passive: true });

    let curX = 0, curY = 0;
    const animateParallax = () => {
      curX += (mouseRef.current.x - curX) * 0.04;
      curY += (mouseRef.current.y - curY) * 0.04;
      if (bgRef.current) {
        bgRef.current.style.transform =
          `translate(calc(-50% + ${curX * 12}px), calc(-50% + ${curY * 8}px)) scale(1.08)`;
      }
      rafMouseRef.current = requestAnimationFrame(animateParallax);
    };
    rafMouseRef.current = requestAnimationFrame(animateParallax);
    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      cancelAnimationFrame(rafMouseRef.current);
    };
  }, []);

  return (
    <div ref={containerRef} className="relative w-full bg-[#050B14]" style={{ height: SCROLL_HEIGHT }}>
      <div className="sticky top-0 w-full h-screen overflow-hidden bg-[#050B14]">

        {/* Loading */}
        {!isLoaded && (
          <div className="absolute inset-0 z-30 flex flex-col items-center justify-center bg-[#050B14] gap-6">
            <div className="text-legalGold font-playfair text-2xl tracking-[0.3em] animate-pulse">
              LOADING
            </div>
            <div className="w-56 h-[1px] bg-white/10 overflow-hidden relative">
              <div
                className="h-full bg-legalGold transition-all duration-200 ease-out"
                style={{ width: `${loadProgress}%` }}
              />
            </div>
            <span className="text-white/25 text-xs tracking-widest tabular-nums">{loadProgress} / 100</span>
          </div>
        )}

        {/* ── 1. CANVAS BASE LAYER (z-10) ── */}
        <canvas
          ref={canvasRef}
          className="absolute inset-0 z-10"
          style={{
            transform: 'translateZ(0)',
            willChange: 'transform',
            filter: 'contrast(1.10) saturate(1.15) brightness(1.03)',
          }}
        />

        {/* ── 2. SUPREME COURT TEXTURE OVERLAY (z-20) ── */}
        {/* Because the canvas paints opaque JPEGs, we must overlay this faintly on top */}
        <div
          className="absolute inset-0 z-20 overflow-hidden pointer-events-none"
        >
          <img
            ref={bgRef}
            src="/images/supreme-court.jpg"
            alt=""
            aria-hidden="true"
            loading="eager"
            style={{
              position: 'absolute',
              top: '50%',
              left: '50%',
              transform: 'translate(-50%, -50%) scale(1.08)',
              minWidth: '110%',
              minHeight: '110%',
              objectFit: 'cover',
              opacity: 0.10, /* 10% opacity, pure alpha blend */
              filter: 'blur(3px) grayscale(20%)',
              willChange: 'transform',
              transition: 'transform 0.1s linear',
            }}
          />
        </div>

        {/* ── 1. CANVAS BASE LAYER (z-10) — The 3D Model ── */}
        <canvas
          ref={canvasRef}
          className="absolute inset-0 z-10"
          style={{
            transform: 'translateZ(0)',
            willChange: 'transform',
            filter: 'contrast(1.10) saturate(1.15) brightness(1.03)',
          }}
        />

        {/* ── 3. CINEMATIC VIGNETTES (z-30) ── */}
        <div className="absolute inset-0 z-30 pointer-events-none" style={{
          background: 'linear-gradient(to top, #050B14 0%, rgba(5,11,20,0.6) 22%, transparent 55%)',
        }} />
        <div className="absolute inset-0 z-30 pointer-events-none" style={{
          background: 'linear-gradient(to right, rgba(5,11,20,0.82) 0%, rgba(5,11,20,0.45) 32%, transparent 60%)',
        }} />
        <div className="absolute inset-0 z-30 pointer-events-none" style={{
          background: 'linear-gradient(to bottom, rgba(5,11,20,0.5) 0%, transparent 18%)',
        }} />

        {/* ── 4. HERO TEXT (z-40) ── */}
        <div className="absolute inset-0 z-40 flex items-center pointer-events-none">
          <div
            ref={textRef}
            className="max-w-xl ml-12 lg:ml-24 pointer-events-auto mt-16"
            style={{ willChange: 'transform, opacity' }}
          >
            <div className="flex items-center gap-4 mb-5">
              <span className="h-[2px] w-10 bg-legalGold" />
              <span className="text-legalGold uppercase tracking-[0.22em] text-xs font-bold">
                Legal Excellence
              </span>
            </div>
            <h1 className="font-playfair text-5xl md:text-6xl lg:text-7xl font-bold mb-5 text-white leading-[1.1]">
              Advocate<br />Kamlesh Kumar<br />
              <span className="text-legalGold">Gupta</span>
            </h1>
            <h2 className="text-xl md:text-2xl text-gray-300 mb-6 font-light tracking-wide border-l-2 border-legalGold pl-4">
              Supreme Court &amp; High Court
            </h2>
            <p className="text-gray-400 max-w-sm mb-10 italic text-base font-serif leading-relaxed">
              "Delivering unyielding justice with integrity."
            </p>
            <a
              href="#contact"
              className="group relative inline-flex items-center gap-3 px-8 py-4 bg-transparent border border-legalGold text-white font-bold uppercase tracking-widest overflow-hidden hover:text-[#050B14] transition-colors duration-300"
            >
              <span className="absolute inset-0 bg-legalGold transform -translate-x-full group-hover:translate-x-0 transition-transform duration-500 ease-out" />
              <span className="relative z-10 flex items-center gap-3">
                Book Consultation
                <svg className="w-5 h-5 group-hover:translate-x-2 transition-transform duration-300"
                  fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </span>
            </a>
          </div>
        </div>

        {/* Scroll cue */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-40 flex flex-col items-center gap-2 opacity-40">
          <span className="text-white text-[10px] uppercase tracking-[0.3em]">Scroll</span>
          <div className="w-[1px] h-14 bg-white/20 overflow-hidden relative">
            <div className="w-full h-1/2 bg-legalGold absolute top-0 animate-[scrollBar_2s_ease-in-out_infinite]" />
          </div>
        </div>

        <style dangerouslySetInnerHTML={{ __html: `
          @keyframes scrollBar {
            0%   { transform: translateY(-100%); }
            100% { transform: translateY(200%); }
          }
        ` }} />
      </div>
    </div>
  );
};

export default HeroAnimation;
