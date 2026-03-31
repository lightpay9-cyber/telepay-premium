import React from 'react';
import { motion } from 'framer-motion';
import { 
  ShieldCheck, 
  HelpCircle, 
  CreditCard, 
  ShieldAlert, 
  Lock,
  Clock,
  RefreshCcw,
  CheckCircle2
} from 'lucide-react';
import { cn, Card } from './ui';
import { Language } from '../types';
import { translations } from '../constants/translations';

interface ServicePolicyProps {
  lang: Language;
  isDarkMode: boolean;
}

export function ServicePolicy({ lang, isDarkMode }: ServicePolicyProps) {
  const t = translations[lang];

  const policies = [
    { 
      title: t.howToPay, 
      desc: t.howToPayDesc, 
      icon: <CreditCard className="w-6 h-6 text-blue-500" />,
      color: "bg-blue-500/10"
    },
    { 
      title: t.verification, 
      desc: t.verificationDesc, 
      icon: <Clock className="w-6 h-6 text-amber-500" />,
      color: "bg-amber-500/10"
    },
    { 
      title: t.refund, 
      desc: t.refundDesc, 
      icon: <RefreshCcw className="w-6 h-6 text-red-500" />,
      color: "bg-red-500/10"
    },
    { 
      title: t.safety, 
      desc: t.safetyDesc, 
      icon: <Lock className="w-6 h-6 text-green-500" />,
      color: "bg-green-500/10"
    }
  ];

  return (
    <div className="space-y-8">
      <div className="text-center">
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="inline-flex p-3 rounded-2xl bg-blue-600/10 mb-4"
        >
          <ShieldCheck className="w-8 h-8 text-blue-500" />
        </motion.div>
        <h2 className="text-4xl font-black mb-2 tracking-tighter">{t.policy}</h2>
        <p className={cn(
          "text-sm font-medium opacity-70 px-4",
          isDarkMode ? "text-zinc-400" : "text-zinc-500"
        )}>
          Our commitment to secure and transparent digital service delivery.
        </p>
      </div>

      <div className="space-y-4">
        {policies.map((item, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: idx * 0.1 }}
          >
            <Card className={cn(
              "p-6 rounded-[2.5rem] border-none shadow-sm relative overflow-hidden group",
              isDarkMode ? "bg-zinc-900 ring-1 ring-white/5" : "bg-white border-zinc-100 shadow-sm"
            )}>
              <div className="flex items-start gap-4">
                <div className={cn(
                  "w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 transition-transform group-hover:scale-110 duration-500",
                  item.color
                )}>
                  {item.icon}
                </div>
                <div>
                  <h3 className="font-black text-lg mb-1">{item.title}</h3>
                  <p className={cn(
                    "text-sm font-medium leading-relaxed opacity-80",
                    isDarkMode ? "text-zinc-400" : "text-zinc-600"
                  )}>
                    {item.desc}
                  </p>
                </div>
              </div>
            </Card>
          </motion.div>
        ))}
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className={cn(
          "p-8 rounded-[3rem] text-center relative overflow-hidden",
          isDarkMode ? "bg-blue-600/5 border border-blue-500/10" : "bg-blue-50 border border-blue-100"
        )}
      >
        <div className="relative z-10">
          <ShieldAlert className="w-10 h-10 text-blue-500 mx-auto mb-4 opacity-50" />
          <p className={cn(
            "text-xs font-bold leading-relaxed",
            isDarkMode ? "text-zinc-400" : "text-zinc-600"
          )}>
             {t.footer}
          </p>
          <div className="mt-6 flex justify-center gap-2">
            <div className="flex items-center gap-1 bg-green-500/10 px-3 py-1 rounded-full">
              <CheckCircle2 className="w-3 h-3 text-green-500" />
              <span className="text-[9px] font-black text-green-500 uppercase">Verified Secure</span>
            </div>
            <div className="flex items-center gap-1 bg-blue-500/10 px-3 py-1 rounded-full">
              <Lock className="w-3 h-3 text-blue-500" />
              <span className="text-[9px] font-black text-blue-500 uppercase">SSL Encrypted</span>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}