import React from 'react';
import { motion } from 'framer-motion';
import { 
  Star, 
  ShieldCheck, 
  Zap, 
  MessageCircle, 
  ArrowRight,
  Sparkles,
  CheckCircle2,
  Globe
} from 'lucide-react';
import { cn, Button, Card } from './ui';
import { Language } from '../types';
import { translations } from '../constants/translations';

interface AboutLightPayProps {
  lang: Language;
  isDarkMode: boolean;
  onBuyNow: () => void;
}

const LOGO_URL = "https://storage.googleapis.com/dala-prod-public-storage/attachments/3376547e-6e69-4bcb-9dc7-7e2e40ac9e49/1774796127897_file_00000000350071fd96075dd346ab694d.png";

export function AboutLightPay({ lang, isDarkMode, onBuyNow }: AboutLightPayProps) {
  const t = translations[lang];

  const features = [
    {
      title: t.feature1Title,
      desc: t.feature1Desc,
      icon: <Zap className="w-6 h-6 text-yellow-500" />,
      color: "bg-yellow-500/10"
    },
    {
      title: t.feature2Title,
      desc: t.feature2Desc,
      icon: <Globe className="w-6 h-6 text-blue-500" />,
      color: "bg-blue-500/10"
    },
    {
      title: t.feature3Title,
      desc: t.feature3Desc,
      icon: <MessageCircle className="w-6 h-6 text-green-500" />,
      color: "bg-green-500/10"
    }
  ];

  return (
    <div className="space-y-10">
      {/* Hero Section */}
      <div className="text-center">
        <motion.div 
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="relative w-32 h-32 mx-auto mb-6"
        >
          <div className="absolute -inset-4 bg-blue-600/20 blur-2xl rounded-full" />
          <img 
            src={LOGO_URL} 
            alt="LightPay Logo" 
            className="relative w-full h-full object-contain rounded-[2rem] shadow-2xl bg-white" 
          />
        </motion.div>
        
        <motion.h2 
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.1 }}
          className="text-4xl font-black tracking-tighter mb-2"
        >
          {t.title}
        </motion.h2>
        <motion.p 
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="text-blue-500 font-black uppercase tracking-[0.3em] text-[10px]"
        >
          {t.aboutTagline}
        </motion.p>
      </div>

      {/* Main Description */}
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.3 }}
      >
        <Card className={cn(
          "p-8 rounded-[2.5rem] border-none shadow-xl relative overflow-hidden",
          isDarkMode ? "bg-zinc-900 ring-1 ring-white/5" : "bg-white border-zinc-100"
        )}>
          <div className="absolute top-0 right-0 p-6 opacity-5">
            <Sparkles className="w-24 h-24" />
          </div>
          <h3 className="text-xl font-black mb-4 flex items-center gap-3">
            <CheckCircle2 className="w-6 h-6 text-blue-500" />
            {t.whatIsLightPay}
          </h3>
          <p className={cn(
            "text-sm font-medium leading-relaxed opacity-80",
            isDarkMode ? "text-zinc-400" : "text-zinc-600"
          )}>
            {t.description}
          </p>
        </Card>
      </motion.div>

      {/* Features Grid */}
      <div className="space-y-4">
        <h3 className="text-lg font-black tracking-tight px-1">{t.whyChooseUs}</h3>
        <div className="grid gap-4">
          {features.map((feature, idx) => (
            <motion.div
              key={idx}
              initial={{ x: -20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.4 + (idx * 0.1) }}
            >
              <Card className={cn(
                "p-5 rounded-[2rem] border-none flex items-center gap-5",
                isDarkMode ? "bg-zinc-900/50 ring-1 ring-white/5" : "bg-zinc-50 border-zinc-100"
              )}>
                <div className={cn("w-14 h-14 rounded-2xl flex items-center justify-center shrink-0 shadow-inner", feature.color)}>
                  {feature.icon}
                </div>
                <div>
                  <h4 className="font-black text-sm">{feature.title}</h4>
                  <p className={cn("text-xs font-medium opacity-60", isDarkMode ? "text-zinc-400" : "text-zinc-500")}>
                    {feature.desc}
                  </p>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Call to Action */}
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.7 }}
        className="pt-4"
      >
        <Button 
          onClick={onBuyNow}
          className="w-full py-8 rounded-[2rem] bg-blue-600 hover:bg-blue-700 text-xl font-black shadow-[0_20px_40px_rgba(37,99,235,0.3)] group transition-all active:scale-95"
        >
          {t.buyNow}
          <ArrowRight className="ml-3 w-6 h-6 group-hover:translate-x-1 transition-transform" />
        </Button>
      </motion.div>
    </div>
  );
}