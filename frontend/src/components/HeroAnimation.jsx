import React, { useEffect, useRef, useState } from 'react';

const TOTAL_FRAMES = 40;

// Particle class for the star background
class Particle {
  constructor(pw, ph) { this.reset(pw, ph); }
  reset(pw, ph) {
    this.x = Math.random() * pw;
    this.y = Math.random() * ph;
    this.r = Math.random() * 1.5 + 0.3;
    this.alpha = Math.random() * 0.5 + 0.1;
    this.dx = (Math.random() - 0.5) * 0.2;
    this.dy = (Math.random() - 0.5) * 0.2;
    this.pulse = Math.random() * Math.PI * 2;
    this.pulseSpeed = 0.01 + Math.random() * 0.01;
    this.isGold = Math.random() < 0.15;
    this.pw = pw;
    this.ph = ph;
  }
  update(ctx) {
    this.pulse += this.pulseSpeed;
    const a = this.alpha * (0.6 + 0.4 * Math.sin(this.pulse));
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
    ctx.fillStyle = this.isGold ? `rgba(197,160,89,${a})` : `rgba(255,255,255,${a})`;
    ctx.fill();
    this.x += this.dx;
    this.y += this.dy;
    if (this.x < 0 || this.x > this.pw || this.y < 0 || this.y > this.ph) this.reset(this.pw, this.ph);
  }
}

const HeroAnimation = () => {
  const canvasRef = useRef(null);
  const containerRef = useRef(null);
  const [isLoaded, setIsLoaded] = useState(false);
  const imagesRef = useRef([]);
  const dprRef = useRef(window.devicePixelRatio || 1);

  const currentFrameRef = useRef(0);
  const targetFrameRef = useRef(0);
  const requestRef = useRef(null);
  const particlesRef = useRef([]);

  // Preload Images
  useEffect(() => {
    let loadedCount = 0;
    for (let i = 1; i <= TOTAL_FRAMES; i++) {
      const img = new Image();
      const frameNum = String(i).padStart(3, '0');
      img.src = `/frames/ezgif-frame-${frameNum}.jpg`;
      img.onload = () => {
        loadedCount++;
        if (loadedCount === TOTAL_FRAMES) setIsLoaded(true);
      };
      imagesRef.current.push(img);
    }
  }, []);

  // Scroll listener
  useEffect(() => {
    if (!isLoaded) return;
    const handleScroll = () => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const scrollPosition = -rect.top;
      const maxScroll = rect.height - window.innerHeight;
      const scrollFraction = Math.max(0, Math.min(1, scrollPosition / maxScroll));
      targetFrameRef.current = Math.min(TOTAL_FRAMES - 1, Math.floor(scrollFraction * TOTAL_FRAMES));
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, [isLoaded]);

  // RAF render loop — particles drawn on the SAME canvas as the character
  useEffect(() => {
    if (!isLoaded) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: false });

    const resizeCanvas = () => {
      const dpr = window.devicePixelRatio || 1;
      dprRef.current = dpr;
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
      // Init particles at physical pixel scale
      particlesRef.current = Array.from({ length: 90 }, () => new Particle(canvas.width, canvas.height));
    };

    const render = () => {
      currentFrameRef.current += (targetFrameRef.current - currentFrameRef.current) * 0.08;
      const safeIndex = Math.max(0, Math.min(TOTAL_FRAMES - 1, Math.round(currentFrameRef.current)));
      const img = imagesRef.current[safeIndex];

      const PW = canvas.width;
      const PH = canvas.height;

      // 1. Fill background
      ctx.fillStyle = '#050B14';
      ctx.fillRect(0, 0, PW, PH);

      // 2. Draw particles FIRST (behind character)
      particlesRef.current.forEach(p => p.update(ctx));

      // 3. Draw character frame on top of particles
      if (img && img.naturalWidth > 0) {
        const imgRatio = img.naturalWidth / img.naturalHeight;
        const canvasRatio = PW / PH;
        let drawWidth, drawHeight, offsetX, offsetY;
        if (canvasRatio > imgRatio) {
          drawWidth = PW;
          drawHeight = PW / imgRatio;
        } else {
          drawHeight = PH;
          drawWidth = PH * imgRatio;
        }
        offsetX = (PW - drawWidth) / 2;
        offsetY = (PH - drawHeight) / 2;
        const navbarHeight = 80 * dprRef.current;
        const verticalShift = navbarHeight * 1.2;

        ctx.imageSmoothingEnabled = true;
        ctx.imageSmoothingQuality = 'high';
        ctx.filter = 'none';
        ctx.drawImage(img, offsetX, offsetY + verticalShift, drawWidth, drawHeight);
      }

      requestRef.current = requestAnimationFrame(render);
    };

    window.addEventListener('resize', resizeCanvas);
    resizeCanvas();
    requestRef.current = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(requestRef.current);
      window.removeEventListener('resize', resizeCanvas);
    };
  }, [isLoaded]);

  const textTranslateY = (currentFrameRef.current / TOTAL_FRAMES) * -30;

  return (
    <div ref={containerRef} className="relative w-full h-[400vh] bg-[#050B14]">
      <div className="sticky top-0 w-full h-screen overflow-hidden">

        {/* Loading */}
        {!isLoaded && (
          <div className="absolute inset-0 z-20 flex items-center justify-center bg-[#050B14]">
            <div className="text-legalGold font-playfair text-2xl animate-pulse">Loading...</div>
          </div>
        )}

        {/* Single canvas — particles + character drawn together, no z-index conflicts */}
        <canvas
          ref={canvasRef}
          className="absolute inset-0 z-0"
          style={{ filter: 'contrast(1.12) saturate(1.18) brightness(1.04)' }}
        />

        {/* Subtle bottom vignette */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#050B14] via-transparent to-transparent z-10 pointer-events-none" />

        {/* Hero Text */}
        <div className="absolute inset-0 z-20 flex items-center pointer-events-none">
          <div
            className="max-w-xl ml-12 lg:ml-24 pointer-events-auto mt-16"
            style={{ transform: `translateY(${textTranslateY}px)` }}
          >
            <div className="flex items-center gap-4 mb-5">
              <span className="h-[2px] w-10 bg-legalGold"></span>
              <span className="text-legalGold uppercase tracking-[0.2em] text-xs font-bold">Legal Excellence</span>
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
            <a href="#contact" className="group relative inline-flex items-center gap-3 px-8 py-4 bg-transparent border border-legalGold text-white font-bold uppercase tracking-widest overflow-hidden hover:text-[#050B14] transition-colors duration-300">
              <span className="absolute inset-0 bg-legalGold transform -translate-x-full group-hover:translate-x-0 transition-transform duration-500 ease-out"></span>
              <span className="relative z-10 flex items-center gap-3">
                Book Consultation
                <svg className="w-5 h-5 group-hover:translate-x-2 transition-transform duration-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </span>
            </a>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2 opacity-50">
          <span className="text-white text-xs uppercase tracking-[0.25em]">Scroll</span>
          <div className="w-[1px] h-14 bg-white/20 overflow-hidden relative">
            <div className="w-full h-1/2 bg-legalGold absolute top-0 animate-[scrollBar_2s_ease-in-out_infinite]"></div>
          </div>
        </div>

        <style dangerouslySetInnerHTML={{__html: `
          @keyframes scrollBar {
            0% { transform: translateY(-100%); }
            100% { transform: translateY(200%); }
          }
        `}} />
      </div>
    </div>
  );
};

export default HeroAnimation;
