import React, { useRef, useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Award } from 'lucide-react';
import AchievementModal from './AchievementModal';

const achievements = [
  {
    id: 1,
    title: 'Best Criminal Defense Advocate',
    subtitle: 'Annual Bar Council Awards 2023',
    description:
      'Recognized by the Allahabad Bar Council for exceptional performance and unmatched dedication in criminal defense matters.',
    details:
      'This prestigious award was conferred following a series of landmark acquittals in highly publicized sessions court trials. Adv. Gupta demonstrated exceptional legal acumen and a deep understanding of criminal jurisprudence, setting a new benchmark for defense attorneys in the region.',
    images: [
      '/achievement-images/card1/img1.jpeg',
      '/achievement-images/card1/img2.jpeg',
    ],
    year: '2019',
    category: 'Excellence Award',
  },
  {
    id: 2,
    title: 'Distinguished Alumni Recognition',
    subtitle: 'Faculty of Law, University of Allahabad',
    description:
      'Honored by the Faculty of Law for outstanding contributions to the legal fraternity and pro bono services.',
    details:
      'The University of Allahabad, a premier institution for legal education in India, selected Adv. Gupta for this honor to recognize his consistent efforts in providing free legal aid to marginalized communities, reflecting the true spirit of the legal profession.',
    images: [
      '/achievement-images/card2/img1.jpeg',
      '/achievement-images/card2/img2.jpeg',
    ],
    year: '2023',
    category: 'Academic Honor',
  },
  {
    id: 3,
    title: 'Supreme Court Landmark Judgment',
    subtitle: 'Constitutional Bench — Right to Privacy',
    description:
      'Successfully argued and contributed to a landmark constitutional bench matter at the Supreme Court of India.',
    details:
      'Played a crucial role as co-counsel in a landmark constitutional case that significantly expanded the interpretation of fundamental rights under Article 21, establishing pivotal precedents in the domain of digital privacy and data protection rights in India.',
    images: [
      '/achievement-images/card3/img1.jpeg',
      '/achievement-images/card3/img2.jpeg',
      '/achievement-images/card3/img3.jpeg',
    ],
    year: '2025',
    category: 'Legal Milestone',
  },
];

/* ─── Card Image Slider (Top Half) ───────────────────────────────────────── */
const CardSlider = ({ images, title }) => {
  const [current, setCurrent] = useState(0);

  /* Auto-slide preview every 3 seconds if multiple images */
  useEffect(() => {
    if (!images || images.length < 2) return;
    const id = setInterval(() => {
      setCurrent(c => (c === images.length - 1 ? 0 : c + 1));
    }, 3000);
    return () => clearInterval(id);
  }, [images]);

  if (!images || images.length === 0) {
    return (
      <div
        className="w-full h-full flex flex-col items-center justify-center gap-3"
        style={{ background: 'rgba(197,160,89,0.05)' }}
      >
        <div
          className="w-16 h-16 rounded-full flex items-center justify-center opacity-40"
          style={{ border: '1px dashed #C5A059' }}
        >
          <Award size={24} style={{ color: '#C5A059' }} />
        </div>
      </div>
    );
  }

  return (
    <div className="relative w-full h-full">
      <AnimatePresence initial={false} mode="wait">
        <motion.img
          key={current}
          src={images[current]}
          alt={`${title} preview`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8 }}
          className="absolute inset-0 w-full h-full object-cover"
          style={{ filter: 'brightness(0.85)' }}
        />
      </AnimatePresence>
      <div
        className="absolute inset-0 z-10"
        style={{
          background: 'linear-gradient(to top, rgba(5,11,20,0.9) 0%, transparent 60%)',
        }}
      />
    </div>
  );
};

/* ─── Achievement Card Component ─────────────────────────────────────────── */
const AchievementCard = ({ achievement, index, onClick }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.7, delay: index * 0.15, ease: 'easeOut' }}
      className="group flex flex-col rounded-2xl overflow-hidden cursor-pointer"
      style={{
        background: 'rgba(255,255,255,0.03)',
        backdropFilter: 'blur(16px)',
        border: '1px solid rgba(255,255,255,0.07)',
        boxShadow: '0 4px 24px rgba(0,0,0,0.25)',
        transition: 'all 0.4s ease',
      }}
      whileHover={{ y: -6 }}
      onClick={() => onClick(achievement)}
    >
      {/* ── TOP HALF: Images ── */}
      <div className="relative h-48 sm:h-56 overflow-hidden">
        <CardSlider images={achievement.images} title={achievement.title} />
        
        {/* Category Badge overlay */}
        <div className="absolute top-4 left-4 z-20">
          <span
            className="text-[10px] font-bold uppercase tracking-[0.2em] px-3 py-1.5 rounded-full"
            style={{
              background: 'rgba(5,11,20,0.6)',
              backdropFilter: 'blur(4px)',
              border: '1px solid rgba(197,160,89,0.4)',
              color: '#C5A059',
            }}
          >
            {achievement.category}
          </span>
        </div>
      </div>

      {/* ── BOTTOM HALF: Details ── */}
      <div className="flex flex-col flex-1 p-6 relative">
        {/* Hover glow line */}
        <div
          className="absolute top-0 left-0 w-full h-[2px] transition-all duration-500 scale-x-0 group-hover:scale-x-100"
          style={{ background: '#C5A059', transformOrigin: 'left' }}
        />

        <div className="flex items-center justify-between mb-3">
          <span className="text-white/30 text-xs tracking-widest font-medium">
            {achievement.year}
          </span>
        </div>

        <h3 className="font-playfair text-xl font-bold text-white leading-tight mb-3 group-hover:text-legalGold transition-colors duration-300">
          {achievement.title}
        </h3>

        <p className="text-gray-400 text-sm leading-relaxed mb-6 line-clamp-2">
          {achievement.description}
        </p>

        {/* Button */}
        <div className="mt-auto">
          <button
            className="group/btn flex items-center gap-2 text-sm uppercase tracking-widest font-semibold pb-1"
            style={{ color: '#C5A059' }}
          >
            Learn More
            <ArrowRight
              size={15}
              className="transition-transform duration-300 group-hover/btn:translate-x-1"
            />
          </button>
        </div>
      </div>
    </motion.div>
  );
};

/* ─── Main Section Component ─────────────────────────────────────────────── */
const Achievements = () => {
  const [selectedAchievement, setSelectedAchievement] = useState(null);

  return (
    <section id="achievements" className="relative py-32 overflow-hidden bg-[#050B14]">
      {/* Background decorations */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse 60% 40% at 80% 20%, rgba(197,160,89,0.04) 0%, transparent 70%)',
        }}
      />

      <div className="container mx-auto px-6 lg:px-20 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8 }}
          className="text-center max-w-3xl mx-auto mb-20"
        >
          <div className="flex items-center justify-center gap-4 mb-6">
            <span className="h-[1px] w-16 bg-legalGold" />
            <span className="text-legalGold uppercase tracking-[0.3em] text-xs font-bold">
              Milestones
            </span>
            <span className="h-[1px] w-16 bg-legalGold" />
          </div>
          <h2 className="font-playfair text-5xl md:text-6xl font-bold text-white mb-6 drop-shadow-xl">
            Key Achievements
          </h2>
          <p className="text-gray-400 text-lg font-light leading-relaxed">
            A distinguished record of accolades and landmark legal victories defining a legacy of excellence.
          </p>
        </motion.div>

        {/* Grid layout for cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {achievements.map((item, index) => (
            <AchievementCard
              key={item.id}
              achievement={item}
              index={index}
              onClick={setSelectedAchievement}
            />
          ))}
        </div>
      </div>

      {/* Bottom separator */}
      <div
        className="absolute bottom-0 w-full h-[1px]"
        style={{
          background: 'linear-gradient(to right, transparent, rgba(197,160,89,0.3), transparent)',
        }}
      />

      {/* Modal Portal */}
      <AnimatePresence>
        {selectedAchievement && (
          <AchievementModal
            achievement={selectedAchievement}
            onClose={() => setSelectedAchievement(null)}
          />
        )}
      </AnimatePresence>
    </section>
  );
};

export default Achievements;
