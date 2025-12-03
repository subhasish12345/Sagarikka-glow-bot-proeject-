import React from 'react';

interface HeroSectionProps {
  onStart: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onStart }) => {
  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Decorative Blobs */}
      <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-rose-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob"></div>
      <div className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] bg-purple-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-2000"></div>
      <div className="absolute bottom-[-20%] left-[20%] w-[600px] h-[600px] bg-pink-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-4000"></div>

      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
        <div className="inline-block mb-4 px-4 py-1.5 rounded-full bg-white/50 backdrop-blur-sm border border-white/60 text-glow-500 text-xs font-semibold tracking-wider uppercase shadow-sm">
          AI-Powered Skincare
        </div>
        
        <h1 className="font-serif text-5xl md:text-7xl font-medium text-glow-600 leading-tight mb-6">
          Your personal <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-glow-400 to-glow-600 italic">beauty architect.</span>
        </h1>
        
        <p className="text-gray-600 text-lg md:text-xl max-w-2xl mx-auto mb-10 font-light">
          GlowBot analyzes your skin needs to build the perfect routine with real products from top Indian brands. No guesswork, just glow.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <button 
            onClick={onStart}
            className="px-8 py-4 bg-white text-gray-700 border border-gray-200 rounded-full font-medium text-lg hover:bg-gray-50 hover:scale-105 transition-all shadow-lg flex items-center gap-3 group"
          >
            <img src="https://www.svgrepo.com/show/475656/google-color.svg" alt="Google" className="w-5 h-5 group-hover:rotate-12 transition-transform" />
            Login with Google
          </button>
          
          <button className="px-8 py-4 bg-transparent text-glow-600 border border-glow-200 rounded-full font-medium text-lg hover:bg-glow-50 transition-colors">
            See How It Works
          </button>
        </div>

        <div className="mt-16 flex justify-center gap-8 opacity-60 grayscale hover:grayscale-0 transition-all duration-700">
           {/* Mock Brand Logos text */}
           <span className="font-serif text-xl">Nykaa</span>
           <span className="font-serif text-xl">Sephora</span>
           <span className="font-serif text-xl">Minimalist</span>
           <span className="font-serif text-xl">Cetaphil</span>
        </div>
      </div>
    </div>
  );
};