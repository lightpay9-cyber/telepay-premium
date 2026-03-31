import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Copy, 
  CheckCircle2, 
  Smartphone, 
  User,
  CreditCard,
  Zap,
  MousePointer2
} from 'lucide-react';
import { cn } from './ui';
import { Language } from '../types';
import { translations } from '../constants/translations';

interface PaymentMethodsProps {
  lang: Language;
  isDarkMode: boolean;
  accountName: string;
  methods: Array<{ id: string; nameKey: string; number: string; color: string }>;
  onCopy: (text: string, index: number) => void;
  copiedIndex: number | null;
}

export function PaymentMethods({ 
  lang, 
  isDarkMode, 
  accountName, 
  methods, 
  onCopy, 
  copiedIndex 
}: PaymentMethodsProps) {
  const t = translations[lang];

  return (
    <div className="space-y-6">
      {/* Account Info Card */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className={cn(
          "relative overflow-hidden rounded-[2.5rem] p-8 border shadow-2xl transition-all duration-500",
          isDarkMode 
            ? "bg-zinc-900 border-zinc-800 ring-1 ring-white/5" 
            : "bg-white border-zinc-100 shadow-blue-500/5"
        )}
      >
        <div className="absolute top-0 right-0 p-4 opacity-5">
          <User className="w-32 h-32" />
        </div>
        
        <div className="relative z-10">
          <div className="flex items-center gap-3 mb-5">
            <div className="bg-blue-600/10 p-2.5 rounded-xl">
              <CreditCard className="w-5 h-5 text-blue-500" />
            </div>
            <span className={cn(
              "text-[10px] font-black uppercase tracking-[0.25em]",
              isDarkMode ? "text-zinc-500" : "text-zinc-400"
            )}>
              {t.accountName}
            </span>
          </div>
          
          <h3 className={cn(
            "text-3xl font-black tracking-tight mb-3 leading-tight",
            isDarkMode ? "text-white" : "text-zinc-900"
          )}>
            {accountName}
          </h3>
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1.5 bg-blue-600/10 px-3 py-1 rounded-full border border-blue-500/20">
              <Zap className="w-3.5 h-3.5 text-blue-500 fill-current" />
              <span className="text-[10px] font-black text-blue-500 uppercase tracking-widest">Merchant Account</span>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Methods List */}
      <div className="space-y-4">
        {methods.map((method, idx) => {
          const isCopied = copiedIndex === idx;
          
          return (
            <motion.div
              key={method.id}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: idx * 0.08 }}
              whileTap={{ scale: 0.97 }}
              onClick={(e) => {
                e.preventDefault();
                onCopy(method.number, idx);
              }}
              className={cn(
                "group relative cursor-pointer rounded-[2rem] border transition-all duration-300 overflow-hidden select-none",
                isDarkMode 
                  ? "bg-zinc-950 border-zinc-800 hover:border-blue-500/50" 
                  : "bg-white border-zinc-200 hover:border-blue-500/30 shadow-sm",
                isCopied && (isDarkMode ? "border-green-500/50 ring-2 ring-green-500/20" : "border-green-500/50 ring-4 ring-green-500/5"),
                "active:brightness-95 active:shadow-inner"
              )}
            >
              <div className="flex items-center p-5">
                <div className={cn(
                  "w-14 h-14 rounded-2xl flex items-center justify-center transition-all duration-700 shrink-0",
                  isCopied 
                    ? "bg-green-500 text-white shadow-[0_0_25px_rgba(34,197,94,0.5)]" 
                    : (isDarkMode ? "bg-zinc-900 text-zinc-400" : "bg-zinc-50 text-zinc-500")
                )}>
                  {isCopied ? (
                    <CheckCircle2 className="w-7 h-7" />
                  ) : (
                    <Smartphone className="w-7 h-7" />
                  )}
                </div>
                
                <div className="flex-1 ml-5">
                  <div className="flex items-center gap-2 mb-1">
                    <p className={cn(
                      "text-[10px] font-black uppercase tracking-[0.2em] opacity-70",
                      isDarkMode ? "text-zinc-500" : "text-zinc-400"
                    )}>
                      {(t as any)[method.nameKey]}
                    </p>
                    <div className={cn(
                      "px-2 py-0.5 rounded-full text-[8px] font-black uppercase tracking-tighter flex items-center gap-1",
                      isCopied 
                        ? "bg-green-500/10 text-green-500" 
                        : (isDarkMode ? "bg-blue-600/10 text-blue-400" : "bg-blue-50 text-blue-600")
                    )}>
                      {isCopied ? t.copied : (
                        <>
                          <MousePointer2 className="w-2 h-2" />
                          {t.clickToCopy}
                        </>
                      )}
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <p className={cn(
                      "text-2xl font-black tracking-tighter transition-colors duration-300",
                      isCopied 
                        ? "text-green-500" 
                        : (isDarkMode ? "text-zinc-50" : "text-zinc-900")
                    )}>
                      {method.number}
                    </p>
                  </div>
                </div>

                <div className={cn(
                  "flex items-center justify-center w-12 h-12 rounded-full transition-all duration-300",
                  isCopied 
                    ? "bg-green-500/10 text-green-500"
                    : "bg-blue-600/5 text-blue-500 group-hover:bg-blue-600/20 group-hover:scale-110"
                )}>
                  {isCopied ? (
                    <CheckCircle2 className="w-6 h-6" />
                  ) : (
                    <Copy className="w-5 h-5" />
                  )}
                </div>
              </div>

              {/* Progress bar visual for copying */}
              <AnimatePresence>
                {isCopied && (
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: "100%" }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 1.5 }}
                    className="absolute bottom-0 left-0 h-1 bg-green-500"
                  />
                )}
              </AnimatePresence>
            </motion.div>
          );
        })}
      </div>

      <div className={cn(
        "p-6 rounded-[2rem] border-dashed border-2 text-center transition-colors",
        isDarkMode ? "border-zinc-800 text-zinc-500" : "border-zinc-200 text-zinc-400"
      )}>
        <p className="text-xs font-bold leading-relaxed flex items-center justify-center gap-2">
          <Zap className="w-4 h-4 text-blue-500" />
          {t.howToPayDesc}
        </p>
      </div>
    </div>
  );
}