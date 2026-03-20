import React from 'react';
import { motion } from 'framer-motion';
import { Scale, Users, FileText, AlertTriangle, Heart } from 'lucide-react';

const practices = [
  {
    title: 'Criminal Law',
    description: 'Relentless defense and strategic representation in high-stakes sessions court and high court matters.',
    icon: <Scale size={28} className="text-white group-hover:text-[#050B14] transition-colors duration-500" />,
    delay: 0.1,
  },
  {
    title: 'Family Court',
    description: 'Navigating complex divorce, alimony, and child custody disputes with compassion and legal precision.',
    icon: <Users size={28} className="text-white group-hover:text-[#050B14] transition-colors duration-500" />,
    delay: 0.2,
  },
  {
    title: 'Consumer Forum',
    description: 'Holding corporations accountable and vehemently protecting your consumer rights from exploitation.',
    icon: <FileText size={28} className="text-white group-hover:text-[#050B14] transition-colors duration-500" />,
    delay: 0.3,
  },
  {
    title: 'Motor Accident Claims',
    description: 'Efficient and aggressive legal assistance in securing your rightful MACT compensation.',
    icon: <AlertTriangle size={28} className="text-white group-hover:text-[#050B14] transition-colors duration-500" />,
    delay: 0.4,
  },
  {
    title: 'Court Marriage',
    description: 'Streamlined, confidential, and legally secure marriage registration and consultation.',
    icon: <Heart size={28} className="text-white group-hover:text-[#050B14] transition-colors duration-500" />,
    delay: 0.5,
  },
];

const PracticeAreas = () => {
  return (
    <section id="practice" className="py-32 bg-[#0A192F] relative overflow-hidden border-t border-legalGold/10">
      {/* Background Decor */}
      <div className="absolute top-0 right-0 w-full h-[500px] bg-gradient-to-b from-[#050B14] to-transparent pointer-events-none"></div>

      <div className="container mx-auto px-6 lg:px-20 relative z-10">
        
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="text-center max-w-3xl mx-auto mb-20"
        >
          <div className="flex items-center justify-center gap-4 mb-6">
            <span className="h-[1px] w-16 bg-legalGold"></span>
            <span className="text-legalGold uppercase tracking-[0.3em] text-xs font-bold">Areas of Expertise</span>
            <span className="h-[1px] w-16 bg-legalGold"></span>
          </div>
          <h2 className="font-playfair text-5xl md:text-6xl font-bold text-white mb-6 drop-shadow-xl">
            Core Practice Areas
          </h2>
          <p className="text-gray-400 text-lg md:text-xl font-light leading-relaxed">
            Delivering peerless, specialized representation across diverse facets of Indian Law.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">
          {practices.map((practice, index) => (
            <motion.div 
               key={index}
               initial={{ opacity: 0, y: 40 }}
               whileInView={{ opacity: 1, y: 0 }}
               viewport={{ once: true, margin: "-50px" }}
               transition={{ duration: 0.8, delay: practice.delay, ease: "easeOut" }}
               className="group relative bg-[#050B14]/60 backdrop-blur-sm border border-white/5 p-10 hover:border-legalGold/50 transition-all duration-500 overflow-hidden cursor-pointer rounded-2xl"
            >
              {/* Hover background slide */}
              <div className="absolute inset-0 bg-legalGold translate-y-[100%] group-hover:translate-y-0 transition-transform duration-500 ease-in-out z-0"></div>
              
              <div className="relative z-10">
                <div className="w-16 h-16 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center mb-8 group-hover:bg-white group-hover:border-transparent transition-all duration-500 shadow-lg">
                  {practice.icon}
                </div>
                <h3 className="text-2xl font-playfair font-bold text-white mb-4 group-hover:text-[#050B14] transition-colors duration-500">
                  {practice.title}
                </h3>
                <p className="text-gray-400 leading-relaxed font-light group-hover:text-[#050B14]/80 transition-colors duration-500">
                  {practice.description}
                </p>

                <div className="mt-8 flex items-center gap-2 text-legalGold group-hover:text-[#050B14] font-semibold text-sm uppercase tracking-widest transition-colors duration-500">
                  <span className="opacity-0 group-hover:opacity-100 -translate-x-4 group-hover:translate-x-0 transition-all duration-500">Learn More</span>
                  <svg className="w-5 h-5 opacity-0 group-hover:opacity-100 -translate-x-4 group-hover:translate-x-0 transition-all duration-500 delay-75" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PracticeAreas;
