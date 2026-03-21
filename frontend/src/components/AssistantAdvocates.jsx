import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Clock, Phone, Scale, Users } from 'lucide-react';

const advocates = [
  {
    id: 1,
    name: 'Adv. Kaustubh Kumar',
    role: 'Criminal and Banking Lawyer',
    experience: '3 Years Experience',
    description:
      'Specializing in criminal defense and bail matters at Sessions Court and High Court, with a strong track record in acquittals and statutory bail applications.',
    image: '/images/advocate1.jpg',
    icon: <Scale size={18} />,
    contact: '+91 92598 00946',
  },
  {
    id: 2,
    name: 'Adv. Harsh Gupta',
    role: 'Taxation Lawyer',
    experience: '1 Years Experience',
    description:
      'Expert in family law disputes including divorce, child custody, and alimony, alongside civil litigation matters at district and subordinate courts.',
    image: '/images/advocate2.jpeg',
    icon: <Users size={18} />,
    contact: '+91 62613 38159',
  },
];

const AdvocateCard = ({ advocate, index }) => {
  const [imgError, setImgError] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.75, delay: index * 0.15, ease: 'easeOut' }}
      whileHover={{ y: -8 }}
      className="group relative rounded-2xl overflow-hidden flex flex-col"
      style={{
        background: 'rgba(255,255,255,0.03)',
        backdropFilter: 'blur(20px)',
        border: '1px solid rgba(255,255,255,0.07)',
        boxShadow: '0 4px 20px rgba(0,0,0,0.15)',
        transition: 'box-shadow 0.4s ease, border-color 0.4s ease',
      }}
    >
      {/* Hover border glow overlay */}
      <div
        className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity duration-400"
        style={{
          border: '1px solid rgba(197,160,89,0.45)',
          boxShadow: '0 0 30px rgba(197,160,89,0.1), inset 0 0 30px rgba(197,160,89,0.03)',
        }}
      />

      {/* Image area */}
      <div className="relative w-full overflow-hidden" style={{ height: 360 }}>
        {!imgError ? (
          <img
            src={advocate.image}
            alt={advocate.name}
            onError={() => setImgError(true)}
            className="w-full h-full object-cover object-[center_15%] transition-transform duration-700 group-hover:scale-105"
            loading="lazy"
          />
        ) : (
          <div
            className="w-full h-full flex items-center justify-center"
            style={{
               background: 'linear-gradient(135deg, #0A192F 0%, #050B14 60%, rgba(197,160,89,0.08) 100%)',
            }}
          >
            <div
              className="w-28 h-28 rounded-full flex items-center justify-center text-5xl font-playfair font-bold"
              style={{
                background: 'rgba(197,160,89,0.1)',
                border: '2px solid rgba(197,160,89,0.3)',
                color: 'rgba(197,160,89,0.8)',
              }}
            >
              {advocate.name.split(' ').slice(1).map(n => n[0]).join('')}
            </div>
          </div>
        )}

        {/* Gradient mask */}
        <div
          className="absolute inset-0 z-20 pointer-events-none"
          style={{
            background: 'linear-gradient(to bottom, transparent 40%, rgba(5,11,20,0.95) 100%)',
          }}
        />

        {/* Role badge */}
        <div className="absolute bottom-4 left-4 right-4 z-30 flex justify-center">
          <div
            className="flex items-center justify-center flex-wrap gap-1.5 px-4 py-2 rounded-2xl text-[11px] font-bold uppercase tracking-wider text-center w-full max-w-full"
            style={{
              background: 'rgba(197,160,89,0.15)',
              border: '1px solid rgba(197,160,89,0.3)',
              color: '#C5A059',
              backdropFilter: 'blur(10px)',
            }}
          >
            {advocate.icon}
            <span className="leading-snug break-words">{advocate.role}</span>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="flex flex-col flex-1 p-6 pt-5">
        <h3 className="font-playfair text-2xl font-bold text-white mb-2 group-hover:text-[#C5A059] transition-colors duration-300">
          {advocate.name}
        </h3>
        
        <div className="flex items-center gap-1.5 text-xs text-gray-400 mb-4 font-medium tracking-wide">
          <Clock size={14} style={{ color: '#C5A059' }} />
          <span>{advocate.experience}</span>
        </div>

        <p className="text-gray-400 text-sm leading-relaxed mb-6">
          {advocate.description}
        </p>

        {/* Contact Strip */}
        <div className="mt-auto">
          <div
            className="flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300"
            style={{
              background: 'rgba(197,160,89,0.05)',
              border: '1px solid rgba(197,160,89,0.15)',
            }}
          >
            <div
              className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0"
              style={{ background: 'rgba(197,160,89,0.1)', color: '#C5A059' }}
            >
              <Phone size={14} />
            </div>
            <a
              href={`tel:${advocate.contact.replace(/\s+/g, '')}`}
              className="text-white font-semibold text-sm tracking-widest hover:text-[#C5A059] transition-colors duration-200"
            >
              {advocate.contact}
            </a>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

const AssistantAdvocates = () => {
  return (
    <section id="team" className="relative py-32 overflow-hidden bg-[#0A192F]">
      <div
        className="absolute top-0 w-full h-[1px]"
        style={{
          background: 'linear-gradient(to right, transparent, rgba(197,160,89,0.3), transparent)',
        }}
      />
      
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse 70% 50% at 20% 60%, rgba(197,160,89,0.04) 0%, transparent 70%)',
        }}
      />

      <div className="container mx-auto px-6 lg:px-20 relative z-10">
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
              Our Legal Team
            </span>
            <span className="h-[1px] w-16 bg-legalGold" />
          </div>
          <h2 className="font-playfair text-5xl md:text-6xl font-bold text-white mb-6 drop-shadow-xl">
            Assistant Advocates
          </h2>
          <p className="text-gray-400 text-lg lg:text-xl font-light leading-relaxed">
            A hand-picked team of dedicated legal professionals working alongside Adv. Kamlesh Kumar Gupta to deliver comprehensive, client-first legal solutions.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 max-w-4xl mx-auto">
          {advocates.map((advocate, index) => (
            <AdvocateCard key={advocate.id} advocate={advocate} index={index} />
          ))}
        </div>
      </div>

      <div
        className="absolute bottom-0 w-full h-[1px]"
        style={{
          background: 'linear-gradient(to right, transparent, rgba(197,160,89,0.3), transparent)',
        }}
      />
    </section>
  );
};

export default AssistantAdvocates;
