import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';

const STATS = [
  { value: 20, suffix: '+', label: 'Years in Practice' },
  { value: 10000, suffix: '+', label: 'Cases Handled' },
  { value: 3, suffix: '', label: 'Supreme & High Courts' },
  { value: 98, suffix: '%', label: 'Success Rate' },
];

function useCountUp(target, duration = 2000, start = false) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!start) return;
    let startTime = null;
    const step = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      setCount(Math.floor(progress * target));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [start, target, duration]);
  return count;
}

const StatCard = ({ value, suffix, label, delay, inView }) => {
  const count = useCountUp(value, 2000, inView);
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8, delay }}
      className="flex flex-col items-center gap-2 group"
    >
      <div className="font-playfair text-5xl md:text-6xl font-black text-white group-hover:text-legalGold transition-colors duration-500">
        {count.toLocaleString()}<span className="text-legalGold">{suffix}</span>
      </div>
      <div className="text-xs text-gray-400 uppercase tracking-[0.25em] font-medium text-center">{label}</div>
    </motion.div>
  );
};

const Stats = () => {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setInView(true); observer.disconnect(); } },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={ref} className="relative bg-[#050B14] py-0 overflow-hidden">
      {/* Gold border top */}
      <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-legalGold to-transparent opacity-30" />

      <div className="relative z-10 bg-[url('data:image/svg+xml,%3Csvg width=%2260%22 height=%2260%22 viewBox=%220 0 60 60%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cg fill=%22none%22 fill-rule=%22evenodd%22%3E%3Cg fill=%22%23c5a059%22 fill-opacity=%220.03%22%3E%3Cpath d=%22M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z%22/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')]">
        <div className="container mx-auto px-6 lg:px-20 py-20">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-6 divide-x-0 lg:divide-x divide-white/5">
            {STATS.map((stat, i) => (
              <StatCard key={i} {...stat} delay={i * 0.15} inView={inView} />
            ))}
          </div>
        </div>
      </div>
      <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-legalGold to-transparent opacity-30" />
    </section>
  );
};

export default Stats;
