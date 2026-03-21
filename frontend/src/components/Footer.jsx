import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-[#050B14] border-t border-white/5 pt-20 pb-10 text-center relative overflow-hidden">
      {/* Decorative center element */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-24 h-24 bg-[#050B14] border border-white/5 rotate-45 flex items-center justify-center">
         <div className="w-16 h-16 border border-legalGold/20 flex items-center justify-center">
             <span className="text-legalGold/40 font-playfair font-black text-xl -rotate-45">KG</span>
         </div>
      </div>

      <div className="container mx-auto px-6 lg:px-20 text-center relative z-10 pt-8">
        <h2 className="font-playfair text-4xl mt-4 text-white mb-3 font-semibold tracking-wide">Advocate Kamlesh Kumar Gupta</h2>
        <p className="mb-12 text-gray-400 font-light text-lg uppercase tracking-[0.2em]">Supreme Court & High Court of India</p>

        <div className="flex justify-center gap-10 mb-16">
           <a href="https://www.instagram.com/advkamlesh123?igsh=M2lkYmk3cXg0anRv" className="relative text-gray-300 text-sm uppercase tracking-widest font-medium hover:text-legalGold transition-colors group">
             Instagram: @advkamlesh123
             <span className="absolute -bottom-2 left-1/2 w-0 h-[1px] bg-legalGold transition-all duration-300 group-hover:w-full group-hover:left-0"></span>
           </a>
           <span className="text-legalGold/30">|</span>
           <a href="https://youtube.com/@kamlesh438?si=UbIRz4l1EiTvd6Bl" className="relative text-gray-300 text-sm uppercase tracking-widest font-medium hover:text-legalGold transition-colors group">
             YouTube: advocate kamlesh kumar
             <span className="absolute -bottom-2 left-1/2 w-0 h-[1px] bg-legalGold transition-all duration-300 group-hover:w-full group-hover:left-0"></span>
           </a>
        </div>
        
        <p className="tracking-[0.2em] uppercase text-xs text-gray-600">
          &copy; {new Date().getFullYear()} Advocate Kamlesh Kumar Gupta. All Rights Reserved. <br/>
          <span className="opacity-50 mt-2 block">Designed with Excellence</span>
        </p>
      </div>
    </footer>
  );
};

export default Footer;
