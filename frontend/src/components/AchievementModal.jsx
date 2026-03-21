import React, { useEffect, useCallback, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight, Award } from 'lucide-react';

/* ─── Image Slider inside modal ─────────────────────────────────────────── */
const ModalSlider = ({ images, title }) => {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(0); // -1 left, 1 right

  const prev = useCallback(() => {
    setDirection(-1);
    setCurrent(c => (c === 0 ? images.length - 1 : c - 1));
  }, [images.length]);

  const next = useCallback(() => {
    setDirection(1);
    setCurrent(c => (c === images.length - 1 ? 0 : c + 1));
  }, [images.length]);

  /* Auto-advance when there are multiple images */
  useEffect(() => {
    if (images.length < 2) return;
    const id = setInterval(() => {
      setDirection(1);
      setCurrent(c => (c === images.length - 1 ? 0 : c + 1));
    }, 4000);
    return () => clearInterval(id);
  }, [images.length]);

  const variants = {
    enter: d => ({ x: d > 0 ? '100%' : '-100%', opacity: 0 }),
    center: { x: 0, opacity: 1 },
    exit:  d => ({ x: d > 0 ? '-100%' : '100%', opacity: 0 }),
  };

  return (
    <div className="relative w-full h-full overflow-hidden bg-[#050B14] rounded-l-2xl">
      <AnimatePresence initial={false} custom={direction} mode="popLayout">
        <motion.div
          key={current}
          custom={direction}
          variants={variants}
          initial="enter"
          animate="center"
          exit="exit"
          transition={{ duration: 0.45, ease: [0.4, 0, 0.2, 1] }}
          className="absolute inset-0"
        >
          {images[current] ? (
            <div className="relative w-full h-full bg-[#050B14] overflow-hidden">
              {/* Blurred atmospheric backdrop to fill the frame luxuriously */}
              <img
                src={images[current]}
                alt=""
                aria-hidden="true"
                className="absolute inset-0 w-full h-full object-cover opacity-30 blur-2xl scale-125"
                style={{ filter: 'brightness(0.7) saturate(1.2)' }}
              />
              {/* Actual image, fully contained so nothing gets cut off */}
              <img
                src={images[current]}
                alt={`${title} — image ${current + 1}`}
                className="relative z-10 w-full h-full object-contain drop-shadow-2xl"
                style={{ filter: 'brightness(0.95) saturate(1.05)' }}
              />
            </div>
          ) : (
            /* Beautiful fallback when no image is present */
            <div
              className="w-full h-full flex flex-col items-center justify-center gap-6"
              style={{
                background:
                  'radial-gradient(ellipse 70% 60% at 50% 40%, rgba(197,160,89,0.12) 0%, #050B14 70%)',
              }}
            >
              <div
                className="w-24 h-24 rounded-full flex items-center justify-center"
                style={{
                  background: 'rgba(197,160,89,0.1)',
                  border: '1px solid rgba(197,160,89,0.3)',
                }}
              >
                <Award size={36} style={{ color: 'rgba(197,160,89,0.7)' }} />
              </div>
              <p className="text-white/20 text-sm text-center px-8">
                Add images to<br />
                <span className="text-legalGold/40 font-mono text-xs">
                  /public/achievement-images/card{'{n}'}
                </span>
              </p>
            </div>
          )}
        </motion.div>
      </AnimatePresence>

      {/* Bottom gradient */}
      <div
        className="absolute inset-0 pointer-events-none rounded-l-2xl"
        style={{
          background:
            'linear-gradient(to top, rgba(5,11,20,0.7) 0%, transparent 50%)',
        }}
      />

      {/* Navigation arrows — only show when multiple images */}
      {images.length > 1 && (
        <>
          <button
            onClick={prev}
            aria-label="Previous image"
            className="absolute left-3 top-1/2 -translate-y-1/2 z-20 w-9 h-9 rounded-full flex items-center justify-center transition-all duration-200 hover:scale-110"
            style={{
              background: 'rgba(5,11,20,0.7)',
              border: '1px solid rgba(197,160,89,0.25)',
              color: '#C5A059',
            }}
          >
            <ChevronLeft size={18} />
          </button>
          <button
            onClick={next}
            aria-label="Next image"
            className="absolute right-3 top-1/2 -translate-y-1/2 z-20 w-9 h-9 rounded-full flex items-center justify-center transition-all duration-200 hover:scale-110"
            style={{
              background: 'rgba(5,11,20,0.7)',
              border: '1px solid rgba(197,160,89,0.25)',
              color: '#C5A059',
            }}
          >
            <ChevronRight size={18} />
          </button>

          {/* Dot indicators */}
          <div className="absolute bottom-4 left-0 right-0 flex justify-center gap-2 z-20">
            {images.map((_, i) => (
              <button
                key={i}
                aria-label={`Go to image ${i + 1}`}
                onClick={() => { setDirection(i > current ? 1 : -1); setCurrent(i); }}
                className="transition-all duration-300"
                style={{
                  width: i === current ? 20 : 6,
                  height: 6,
                  borderRadius: 9999,
                  background:
                    i === current ? '#C5A059' : 'rgba(197,160,89,0.3)',
                }}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
};

/* ─── Main Modal Component ───────────────────────────────────────────────── */
const AchievementModal = ({ achievement, onClose }) => {
  /* ESC to close */
  useEffect(() => {
    const onKey = e => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', onKey);
    /* Lock body scroll */
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [onClose]);

  return (
    <motion.div
      key="modal-backdrop"
      className="fixed inset-0 z-[999] flex items-center justify-center p-4 sm:p-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      style={{ backdropFilter: 'blur(12px)', background: 'rgba(5,11,20,0.82)' }}
      onClick={e => { if (e.target === e.currentTarget) onClose(); }}
    >
      {/* Modal panel */}
      <motion.div
        key="modal-panel"
        className="relative w-full max-w-4xl max-h-[90vh] overflow-hidden rounded-2xl flex flex-col md:flex-row"
        initial={{ scale: 0.88, opacity: 0, y: 24 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.9, opacity: 0, y: 16 }}
        transition={{ duration: 0.4, ease: [0.4, 0, 0.2, 1] }}
        style={{
          background: 'rgba(10,25,47,0.95)',
          border: '1px solid rgba(197,160,89,0.2)',
          boxShadow:
            '0 0 60px rgba(197,160,89,0.08), 0 40px 80px rgba(0,0,0,0.6)',
        }}
      >
        {/* ── LEFT: Image slider ── */}
        <div className="w-full md:w-[45%] min-h-[260px] md:min-h-[480px] flex-shrink-0">
          <ModalSlider images={achievement.images} title={achievement.title} />
        </div>

        {/* ── RIGHT: Details ── */}
        <div
          className="flex flex-col flex-1 p-7 md:p-10 overflow-y-auto"
          style={{ background: 'rgba(5,11,20,0.5)' }}
        >
          {/* Category + Year */}
          <div className="flex items-center gap-3 mb-5 flex-wrap">
            <span
              className="text-[11px] font-bold uppercase tracking-[0.2em] px-3 py-1 rounded-full"
              style={{
                background: 'rgba(197,160,89,0.12)',
                border: '1px solid rgba(197,160,89,0.3)',
                color: '#C5A059',
              }}
            >
              {achievement.category}
            </span>
            <span className="text-white/30 text-xs tracking-widest">
              {achievement.year}
            </span>
          </div>

          {/* Title */}
          <h2 className="font-playfair text-2xl md:text-3xl font-bold text-white leading-snug mb-2">
            {achievement.title}
          </h2>

          {/* Subtitle */}
          <p
            className="text-sm font-semibold uppercase tracking-wider mb-5"
            style={{ color: 'rgba(197,160,89,0.7)' }}
          >
            {achievement.subtitle}
          </p>

          {/* Divider */}
          <div
            className="w-12 h-[2px] mb-6 rounded-full"
            style={{ background: '#C5A059', opacity: 0.5 }}
          />

          {/* Description */}
          <p className="text-gray-300 leading-relaxed text-base mb-6">
            {achievement.description}
          </p>

          {/* Extra details if present */}
          {achievement.details && (
            <div
              className="rounded-xl p-5 mt-auto"
              style={{
                background: 'rgba(197,160,89,0.05)',
                border: '1px solid rgba(197,160,89,0.12)',
              }}
            >
              <p className="text-gray-400 text-sm leading-relaxed">
                {achievement.details}
              </p>
            </div>
          )}

          {/* Gold accent line at bottom */}
          <div className="mt-8 h-[1px] w-full" style={{ background: 'linear-gradient(to right, rgba(197,160,89,0.4), transparent)' }} />
        </div>

        {/* ── Close button ── */}
        <button
          onClick={onClose}
          aria-label="Close modal"
          className="absolute top-4 right-4 z-50 w-9 h-9 rounded-full flex items-center justify-center transition-all duration-200 hover:scale-110 hover:rotate-90"
          style={{
            background: 'rgba(5,11,20,0.8)',
            border: '1px solid rgba(197,160,89,0.3)',
            color: '#C5A059',
          }}
        >
          <X size={16} />
        </button>
      </motion.div>
    </motion.div>
  );
};

export default AchievementModal;
