import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { translations } from '../constants/translations';
import { Language } from '../types';
import { useSound } from '../hooks/useSound';

interface IntroProps {
  onComplete: () => void;
  lang: Language;
}

const LOGO_URL = "https://storage.googleapis.com/dala-prod-public-storage/attachments/3376547e-6e69-4bcb-9dc7-7e2e40ac9e49/1774920206445_file_00000000957071f59c3fbd6726061d23.png";

export function Intro({ onComplete, lang }: IntroProps) {
  const [isExiting, setIsExiting] = useState(false);
  const { playToggle, playOpen } = useSound();
  const t = translations[lang];

  useEffect(() => {
    const soundTimer = setTimeout(() => {
      playOpen(0.9);
    }, 500);

    const timer = setTimeout(() => {
      setIsExiting(true);
      setTimeout(onComplete, 1000); 
    }, 4500); 

    return () => {
      clearTimeout(soundTimer);
      clearTimeout(timer);
    };
  }, [onComplete, playOpen]);

  const handleSkip = () => {
    playToggle();
    setIsExiting(true);
    setTimeout(onComplete, 800);
  };

  return (
    <AnimatePresence mode="wait">
      {!isExiting && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-zinc-950 overflow-hidden"
        >
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(37,99,235,0.15),transparent_70%)]" />
          
          <motion.div 
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 2, ease: "easeOut" }}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-600/10 blur-[120px] rounded-full -z-10" 
          />

          <div className="relative flex flex-col items-center gap-12 px-8 text-center w-full max-w-md">
            <motion.div
              initial={{ y: 40, opacity: 0, scale: 0.9 }}
              animate={{ y: 0, opacity: 1, scale: 1 }}
              transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
              className="relative"
            >
              <div className="relative w-72 h-72 bg-white rounded-none p-0 shadow-[0_0_80px_rgba(37,99,235,0.3)] overflow-hidden flex items-center justify-center transition-all duration-1000">
                <img 
                  src={LOGO_URL} 
                  alt="LightPay Logo" 
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 ring-1 ring-inset ring-black/10" />
              </div>
              
              <motion.div
                animate={{ 
                  scale: [1, 1.1, 1],
                  opacity: [0.2, 0.4, 0.2],
                }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -inset-10 bg-blue-500/10 blur-[60px] -z-10"
              />
            </motion.div>

            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.8, duration: 1.2 }}
              className="space-y-4"
            >
              <div className="flex flex-col items-center">
                <h1 className="text-6xl font-black tracking-tighter text-white drop-shadow-2xl">
                  Light<span className="text-blue-500">Pay</span>
                </h1>
                <p className="text-zinc-500 font-black text-[10px] uppercase tracking-[0.5em] mt-4 opacity-60">
                  {t.branding}
                </p>
              </div>
            </motion.div>
          </div>

          <div className="absolute bottom-24 w-48 h-[2px] bg-zinc-900 rounded-full overflow-hidden">
            <motion.div 
              initial={{ width: 0 }}
              animate={{ width: "100%" }}
              transition={{ duration: 4, ease: "linear" }}
              className="h-full bg-blue-500"
            />
          </div>
          
          <motion.button 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 2.5 }}
            whileTap={{ scale: 0.9 }}
            onClick={handleSkip}
            className="absolute bottom-10 text-zinc-500 text-[10px] font-black hover:text-white transition-all px-10 py-3 uppercase tracking-[0.4em] ring-1 ring-zinc-800 rounded-full bg-zinc-950/50 backdrop-blur-md"
          >
            {lang === 'EN' ? 'Skip' : 'Darbi'}
          </motion.button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}