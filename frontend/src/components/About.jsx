import React from 'react';
import { motion } from 'framer-motion';

const About = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2, duration: 0.8 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
  };

  return (
    <section id="about" className="py-32 bg-[#050B14] relative overflow-hidden">
      {/* Absolute glow effects for premium dark mode */}
      <div className="absolute top-1/4 -left-64 w-[500px] h-[500px] bg-legalGold/5 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-blue-900/10 rounded-full blur-[150px] pointer-events-none"></div>

      <motion.div 
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        className="container mx-auto px-6 lg:px-20 relative z-10 flex flex-col lg:flex-row gap-20 items-center"
      >
        {/* Left Typography & Content */}
        <div className="flex-1 w-full relative">
          <motion.div variants={itemVariants} className="flex items-center gap-4 mb-8">
            <span className="h-[1px] w-20 bg-legalGold"></span>
            <span className="text-legalGold uppercase tracking-[0.3em] text-xs font-bold">About Chambers</span>
          </motion.div>
          
          <motion.h2 variants={itemVariants} className="font-playfair text-5xl md:text-6xl lg:text-7xl font-bold mb-8 text-white leading-[1.1]">
            Defining <br/>
            <span className="text-legalGold relative">
               Excellence 
               <span className="absolute -bottom-2 left-0 w-full h-[2px] bg-gradient-to-r from-legalGold to-transparent"></span>
            </span> <br/>
            in Litigation
          </motion.h2>
          
          <motion.p variants={itemVariants} className="text-gray-400 text-lg md:text-xl font-light mb-8 leading-relaxed">
            Advocate Kamlesh Kumar Gupta brings decades of unyielding dedication to the Indian judicial system, serving as a pillar of legal insight across the honorable Supreme Court of India and High Court of Lucknow/Prayagraj.
          </motion.p>
          
          <motion.p variants={itemVariants} className="text-gray-500 text-base mb-12 leading-relaxed max-w-2xl border-l border-white/10 pl-6">
            With profound expertise traversing Criminal Law, Complex Family Disputes, Consumer Forums, and Motor Accident Claims, our chambers prioritize uncompromising integrity, strict client confidentiality, and the relentless pursuit of justice.
          </motion.p>

          <motion.div variants={itemVariants} className="flex gap-12 text-white mt-12">
            <div>
              <div className="font-playfair text-5xl font-black text-white drop-shadow-[0_0_15px_rgba(255,255,255,0.1)] mb-2 group">
                 <span className="text-legalGold">20</span>+
              </div>
              <div className="text-xs text-legalGold uppercase tracking-[0.2em] font-semibold">Years Legacy</div>
            </div>
            <div>
              <div className="font-playfair text-5xl font-black text-white drop-shadow-[0_0_15px_rgba(255,255,255,0.1)] mb-2">
                 10k<span className="text-legalGold">+</span>
              </div>
              <div className="text-xs text-legalGold uppercase tracking-[0.2em] font-semibold">Cases Handled</div>
            </div>
          </motion.div>
        </div>

        {/* Right Modern Glass Card / Accent Image */}
        <motion.div variants={itemVariants} className="flex-1 w-full lg:max-w-md relative">
           <div className="relative aspect-[4/5] w-full rounded-tr-[80px] rounded-bl-[80px] overflow-hidden border border-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.5)] bg-[#0A192F]/50 backdrop-blur-xl group">
             
             {/* Subdued Premium Background Image */}
             <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1589829085413-56de8ae18c73?auto=format&fit=crop&q=80')] bg-cover bg-center opacity-20 filter grayscale group-hover:filter-none group-hover:opacity-40 transition-all duration-1000 mix-blend-overlay"></div>
             
             {/* Absolute overlay for modern text floating */}
             <div className="absolute inset-0 p-12 flex flex-col justify-end">
                <div className="w-16 h-16 bg-legalGold/10 border border-legalGold/30 backdrop-blur-md rounded-full flex items-center justify-center mb-6 text-legalGold group-hover:scale-110 transition-transform duration-500">
                  <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 6l3 1m0 0l-3 9a5.002 5.002 0 006.001 0M6 7l3 9M6 7l6-2m6 2l3-1m-3 1l-3 9a5.002 5.002 0 006.001 0M18 7l3 9m-3-9l-6-2m0-2v2m0 16V5m0 16H9m3 0h3" />
                  </svg>
                </div>
                <h3 className="font-playfair text-3xl text-white mb-3">Unwavering Commitment</h3>
                <p className="text-sm text-gray-400 font-light leading-relaxed">
                  "Injustice anywhere is a threat to justice everywhere." Providing strategic representation and expert counsel.
                </p>
             </div>
           </div>

           {/* Floating gold element */}
           <motion.div 
             animate={{ y: [0, -20, 0] }}
             transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
             className="absolute -top-10 -right-10 w-32 h-32 rounded-full border border-legalGold/30 bg-legalGold/5 backdrop-blur-lg flex items-center justify-center -z-10"
           >
              <div className="w-16 h-16 border border-legalGold/50 rounded-full"></div>
           </motion.div>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default About;
