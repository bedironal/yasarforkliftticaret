/**
 * ============================================================================
 * Project: Yaşar Forklift Ticaret - Coming Soon
 * Developer: Bedir Önal
 * Description: Handcrafted landing page with custom animations and effects.
 * ============================================================================
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';

const ForkliftIllustration = () => {
  return (
    <div className="relative w-48 h-48 sm:w-56 sm:h-56 md:w-64 md:h-64 mx-auto mb-4 sm:mb-6 md:mb-2 drop-shadow-2xl">
      <svg viewBox="0 0 240 240" className="w-full h-full overflow-visible">
        <defs>
          <linearGradient id="bodyGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#fbbf24" />
            <stop offset="100%" stopColor="#b45309" />
          </linearGradient>
          <linearGradient id="glassGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#71717a" />
            <stop offset="100%" stopColor="#27272a" />
          </linearGradient>
          <linearGradient id="lightBeam" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="rgba(251, 191, 36, 0.5)" />
            <stop offset="100%" stopColor="rgba(251, 191, 36, 0)" />
          </linearGradient>
        </defs>

        {/* Headlight Beam */}
        <motion.path
          d="M 130 110 L 240 70 L 240 150 Z"
          fill="url(#lightBeam)"
          animate={{ opacity: [0.2, 0.6, 0.2] }}
          transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
          style={{ mixBlendMode: 'screen' }}
        />

        {/* Forklift Body Group (Engine Idle Vibration) */}
        <motion.g
          animate={{ y: [0, -1.5, 0] }}
          transition={{ repeat: Infinity, duration: 0.15, ease: "linear" }}
        >
          {/* Chassis */}
          <rect x="30" y="100" width="100" height="60" rx="12" fill="url(#bodyGrad)" />
          <path d="M 110 100 L 130 110 L 130 160 L 110 160 Z" fill="#d97706" />

          {/* Cabin */}
          <path d="M 45 100 L 55 45 Q 60 40 70 40 H 100 Q 110 40 110 50 L 115 100 Z" fill="url(#glassGrad)" stroke="#fbbf24" strokeWidth="2" />
          
          {/* Roll cage details */}
          <path d="M 55 45 L 45 100" stroke="#18181b" strokeWidth="4" />
          <path d="M 110 50 L 115 100" stroke="#18181b" strokeWidth="4" />
          <path d="M 85 40 L 85 100" stroke="#18181b" strokeWidth="4" />
          
          {/* Seat & Steering Wheel */}
          <rect x="60" y="70" width="15" height="30" rx="4" fill="#18181b" />
          <path d="M 85 75 L 95 65" stroke="#18181b" strokeWidth="3" strokeLinecap="round" />

          {/* Headlight */}
          <circle cx="128" cy="110" r="6" fill="#fef08a" />
          
          {/* Back weight */}
          <rect x="25" y="110" width="15" height="40" rx="4" fill="#3f3f46" />
        </motion.g>

        {/* Mast */}
        <motion.g
          animate={{ y: [0, -1.5, 0] }}
          transition={{ repeat: Infinity, duration: 0.15, ease: "linear" }}
        >
          <rect x="135" y="20" width="14" height="150" rx="3" fill="#3f3f46" />
          <rect x="140" y="25" width="4" height="140" fill="#18181b" />
        </motion.g>

        {/* Forks and Pallet (Lifting Animation) */}
        <motion.g
          animate={{ y: [0, -70, 0] }}
          transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
        >
          {/* Fork Carriage */}
          <rect x="149" y="130" width="8" height="35" rx="2" fill="#27272a" />
          <rect x="130" y="135" width="20" height="25" rx="2" fill="#52525b" />
          
          {/* The Forks */}
          <path d="M 155 160 H 210" stroke="#a1a1aa" strokeWidth="6" strokeLinecap="round" />
          
          {/* Pallet */}
          <rect x="160" y="148" width="45" height="8" rx="1" fill="#b45309" />
          <rect x="165" y="150" width="5" height="6" fill="#78350f" />
          <rect x="180" y="150" width="5" height="6" fill="#78350f" />
          <rect x="195" y="150" width="5" height="6" fill="#78350f" />

          {/* Boxes on Pallet */}
          <rect x="162" y="118" width="20" height="30" rx="2" fill="#e2e8f0" />
          <rect x="184" y="128" width="20" height="20" rx="2" fill="#cbd5e1" />
          <path d="M 162 125 H 182" stroke="#94a3b8" strokeWidth="2" />
          <path d="M 184 135 H 204" stroke="#94a3b8" strokeWidth="2" />
        </motion.g>

        {/* Wheels */}
        <motion.g>
          {/* Back Wheel */}
          <circle cx="55" cy="165" r="20" fill="#09090b" stroke="#3f3f46" strokeWidth="5" />
          <circle cx="55" cy="165" r="8" fill="#fbbf24" />
          {/* Front Wheel */}
          <circle cx="115" cy="165" r="20" fill="#09090b" stroke="#3f3f46" strokeWidth="5" />
          <circle cx="115" cy="165" r="8" fill="#fbbf24" />
        </motion.g>
      </svg>
    </div>
  );
};

export default function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [mousePosition, setMousePosition] = useState({ 
    x: typeof window !== 'undefined' ? window.innerWidth / 2 : 0, 
    y: typeof window !== 'undefined' ? window.innerHeight / 2 : 0 
  });

  useEffect(() => {
    // Loading screen timer
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2200);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    // Developer Signature in Console
    console.log(
      "%c 🚀 Developed by Bedir Önal %c https://bedironal.com ",
      "background: #f59e0b; color: #000; font-size: 12px; font-weight: bold; padding: 4px 8px; border-radius: 4px 0 0 4px;",
      "background: #18181b; color: #f59e0b; font-size: 12px; padding: 4px 8px; border-radius: 0 4px 4px 0; border: 1px solid #f59e0b;"
    );

    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    const handleTouchMove = (e: TouchEvent) => {
      if (e.touches.length > 0) {
        setMousePosition({ x: e.touches[0].clientX, y: e.touches[0].clientY });
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('touchmove', handleTouchMove);
    
    // Update initial position once mounted
    setMousePosition({ x: window.innerWidth / 2, y: window.innerHeight / 2 });

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('touchmove', handleTouchMove);
    };
  }, []);

  return (
    <div className="relative flex flex-col min-h-screen bg-zinc-950 text-zinc-200 overflow-hidden font-sans selection:bg-amber-500/30">
      <AnimatePresence>
        {isLoading && (
          <motion.div
            key="loader"
            initial={{ y: 0 }}
            exit={{ y: "-100%" }}
            transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-zinc-950 border-b-4 border-amber-500 shadow-[0_10px_30px_rgba(0,0,0,0.8)]"
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="flex flex-col items-center"
            >
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-display font-bold text-white tracking-[0.2em] uppercase mb-8 flex items-center gap-3">
                <span className="text-amber-500">YAŞAR</span> FORKLİFT
              </h2>
              <div className="w-48 sm:w-64 h-1 bg-zinc-800 rounded-full overflow-hidden relative">
                <motion.div
                  initial={{ width: "0%" }}
                  animate={{ width: "100%" }}
                  transition={{ duration: 1.8, ease: "easeInOut" }}
                  className="absolute top-0 left-0 h-full bg-gradient-to-r from-amber-500 to-amber-300 shadow-[0_0_10px_rgba(251,191,36,0.5)]"
                />
              </div>
              <motion.p 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5, duration: 0.5 }}
                className="mt-4 text-xs text-zinc-500 tracking-widest uppercase"
              >
                Sistem Başlatılıyor...
              </motion.p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mouse Spotlight Effect */}
      <div
        className="pointer-events-none fixed inset-0 z-30 transition-opacity duration-300"
        style={{
          background: `radial-gradient(600px circle at ${mousePosition.x}px ${mousePosition.y}px, rgba(251, 191, 36, 0.07), transparent 40%)`,
        }}
      />

      {/* Classic Subtle Background Pattern */}
      <div 
        className="absolute inset-0 z-0 opacity-[0.03]" 
        style={{ 
          backgroundImage: 'radial-gradient(#fff 1px, transparent 1px)', 
          backgroundSize: '32px 32px' 
        }}
      />

      {/* Main Content */}
      <main className="relative z-10 flex-grow flex flex-col items-center justify-center px-4 sm:px-6 py-12 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 2.4, ease: "easeOut" }}
          className="max-w-3xl mx-auto w-full"
        >
          {/* Custom Animated 3D-ish Forklift */}
          <ForkliftIllustration />

          <h2 className="text-xs sm:text-sm md:text-base font-semibold tracking-[0.2em] text-amber-500 uppercase mb-3 sm:mb-4">
            yasarforkliftticaret.com
          </h2>

          <h1 className="text-4xl sm:text-5xl md:text-7xl font-display font-bold tracking-tight text-white mb-4 sm:mb-6">
            Yakında <br className="md:hidden" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-200 to-amber-500">
              Hizmetinizdeyiz
            </span>
          </h1>

          <p className="text-base sm:text-lg md:text-xl text-zinc-400 max-w-2xl mx-auto leading-relaxed font-light px-2 sm:px-0">
            Yaşar Forklift Ticaret olarak, profesyonel <strong className="font-medium text-zinc-200">forklift kiralama</strong> ve <strong className="font-medium text-zinc-200">palet alım satım</strong> hizmetlerimizle çok yakında yeni web sitemizde sizlerle olacağız.
          </p>
        </motion.div>
      </main>

      {/* Copyright & Developer Signature Footer */}
      <motion.footer 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 2.8 }}
        className="relative z-20 py-6 text-center flex flex-col items-center justify-center gap-1.5 mt-auto"
      >
        <p className="text-[10px] sm:text-xs text-zinc-500 font-medium tracking-wider px-4">
          &copy; {new Date().getFullYear()} Yaşar Forklift Ticaret. Tüm hakları saklıdır.
        </p>
        <p className="text-[10px] sm:text-[11px] text-zinc-600">
          Developed by <span className="text-amber-500/80 font-semibold tracking-wide">Bedir Önal</span>
        </p>
      </motion.footer>
    </div>
  );
}
