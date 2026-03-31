import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Users, 
  ArrowLeft, 
  Hourglass,
  Bell,
  ExternalLink,
  Sparkles
} from 'lucide-react';
import { Card, cn, Button } from './ui';
import { Translation, Language } from '../types';
import { toast } from 'sonner';
import { AtomicUsernameInput } from './AtomicUsernameInput';

interface ReferEarnProps {
  onBack: () => void;
  t: Translation;
  lang: Language;
  isDarkMode: boolean;
  playAction: () => void;
  playSuccess: () => void;
  handleCopy: (text: string) => void;
}

const LOGO_URL = "https://storage.googleapis.com/dala-prod-public-storage/attachments/3376547e-6e69-4bcb-9dc7-7e2e40ac9e49/1774796127897_file_00000000350071fd96075dd346ab694d.png";
const COMING_SOON_IMAGE = "https://storage.googleapis.com/dala-prod-public-storage/generated-images/593e758b-acb6-4dde-bab3-d5071dea62a0/referral-coming-soon-87b820b4-1774789567789.webp";
const BG_PATTERN = "https://storage.googleapis.com/dala-prod-public-storage/generated-images/593e758b-acb6-4dde-bab3-d5071dea62a0/professional-dark-background-fbe8306d-1774791086277.webp";

export const ReferEarn: React.FC<ReferEarnProps> = ({ 
  onBack, 
  t, 
  isDarkMode, 
  playAction,
  playSuccess,
}) => {
  const [usernames, setUsernames] = useState<string[]>([]);

  const handleSubmitProof = () => {
    if (usernames.length === 0) {
      toast.error(t.enterUsernameError);
      return;
    }

    playSuccess();
    
    const formattedUsernames = usernames.map(u => u.startsWith('@') ? u : `@${u}`).join(', ');
    const nl = String.fromCharCode(10);
    const msg = "\ud83d\udd14 REFERRAL PAYMENT PROOF" + nl + nl + "\ud83c\udd94 Telegram(s): " + formattedUsernames + nl + nl + "I am sending the payment screenshot below for referral bonus verification.";
    
    const supportUrl = "https://t.me/LightPay_support?text=" + encodeURIComponent(msg);
    
    if (window.Telegram?.WebApp) {
      window.Telegram.WebApp.openTelegramLink(supportUrl);
    } else {
      window.open(supportUrl, '_blank');
    }
    toast.success(t.openingChat);
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      className="w-full max-w-md mx-auto px-4 pb-32 pt-4"
    >
      <button onClick={onBack} className={cn("mb-6 flex items-center gap-2 font-black text-sm transition-colors", isDarkMode ? "text-zinc-400 hover:text-white" : "text-zinc-500 hover:text-zinc-900")}>
        <ArrowLeft className="w-4 h-4" /> {t.home}
      </button>

      <div className="relative mb-10 rounded-[3rem] overflow-hidden shadow-2xl border border-white/10 group bg-zinc-950">
        <img src={COMING_SOON_IMAGE} alt="Referral Program Coming Soon" className="w-full h-80 object-cover opacity-80 group-hover:scale-105 transition-transform duration-1000" />
        <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/20 to-transparent flex flex-col justify-end p-10 text-center">
           <div className="mx-auto mb-6 bg-orange-500/20 backdrop-blur-md p-4 rounded-full border border-orange-500/30">
              <Hourglass className="w-10 h-10 text-orange-500 animate-spin-slow" />
           </div>
          <h2 className="text-4xl font-black text-white leading-tight mb-3 tracking-tighter">{t.referAndEarn}</h2>
          <p className="text-orange-400 font-black uppercase tracking-[0.3em] text-[10px]">{t.referComingSoon}</p>
        </div>
      </div>

      <Card className={cn("p-10 text-center border-none mb-12 rounded-[2.5rem]", isDarkMode ? "bg-zinc-900/50 ring-1 ring-orange-500/20" : "bg-white shadow-sm ring-1 ring-orange-100")}>
        <div className="w-16 h-16 bg-orange-500/10 rounded-2xl flex items-center justify-center mx-auto mb-6">
           <Users className="w-10 h-10 text-orange-500 opacity-60" />
        </div>
        <h3 className="text-2xl font-black mb-3 tracking-tight">{t.buildingBig}</h3>
        <p className={cn("text-sm font-medium leading-relaxed mb-8 opacity-70", isDarkMode ? "text-zinc-400" : "text-zinc-600")}>{t.maintenanceDesc}</p>
        <div className="flex justify-center">
          <div className="flex items-center gap-2.5 bg-orange-500/10 px-5 py-2.5 rounded-full border border-orange-500/20">
            <Bell className="w-4 h-4 text-orange-500" />
            <span className="text-[10px] font-black uppercase tracking-widest text-orange-500">{t.stayTuned}</span>
          </div>
        </div>
      </Card>

      <div className="mb-12 space-y-6">
        <div className="flex items-center gap-4 px-2">
          <div className="w-12 h-12 bg-zinc-900 rounded-2xl flex items-center justify-center ring-1 ring-white/20 shadow-xl overflow-hidden p-2">
             <img src={LOGO_URL} className="w-full h-full object-contain" alt="Logo" />
          </div>
          <h3 className="text-2xl font-black tracking-tighter text-zinc-900 dark:text-white">{t.reportReferral}</h3>
        </div>

        <Card className={cn("relative py-14 border-none ring-1 ring-white/10 shadow-2xl bg-black text-white overflow-hidden rounded-[3rem]")}>
          <div className="absolute inset-0 opacity-10 pointer-events-none" style={{ backgroundImage: "url(" + BG_PATTERN + ")", backgroundSize: 'cover', backgroundPosition: 'center' }} />
          <div className="relative z-10 px-8 text-center">
            <div className="mb-12">
               <div className="relative w-32 h-32 mx-auto mb-8 transition-transform duration-700 hover:scale-105">
                 <div className="absolute -inset-4 bg-blue-600/15 blur-2xl rounded-[3rem]" />
                 <div className="relative w-full h-full bg-zinc-900/90 backdrop-blur-xl rounded-[2.5rem] ring-1 ring-white/20 shadow-2xl overflow-hidden flex items-center justify-center">
                    <img src={LOGO_URL} alt="LightPay" className="w-full h-full object-contain p-4" />
                 </div>
                 <Sparkles className="absolute -top-4 -right-4 w-10 h-10 text-blue-500 animate-pulse" />
               </div>
               <p className="text-blue-500 text-[10px] font-black uppercase tracking-[0.4em] mb-2">{t.shineTagline}</p>
               <p className="text-zinc-400 text-xs font-medium leading-relaxed max-w-[240px] mx-auto opacity-80">
                 {t.instructionText}
               </p>
            </div>

            <div className="space-y-8 text-left">
              <div>
                <div className="flex items-center justify-between mb-3 ml-1">
                   <label className="text-[10px] font-black uppercase tracking-widest text-zinc-500">{t.telegramUsername}</label>
                   <div className="flex items-center gap-2">
                     <span className="relative flex h-2 w-2">
                       <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                       <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
                     </span>
                     <span className="text-[9px] bg-blue-600/10 text-blue-400 px-3 py-1 rounded-full font-black uppercase tracking-tighter ring-1 ring-blue-500/20">{t.atomicEntry}</span>
                   </div>
                </div>
                <AtomicUsernameInput value={usernames} onChange={setUsernames} placeholder={t.usernamePlaceholder} isDarkMode={true} />
              </div>
            </div>
            
            <div className="mt-12">
                <Button 
                  className="w-full font-black py-7 text-xl bg-blue-600 hover:bg-blue-700 shadow-[0_20px_40px_rgba(37,99,235,0.3)] group rounded-[2rem] transition-all active:scale-95"
                  onClick={handleSubmitProof}
                >
                  {t.submitApproval}
                  <ExternalLink className="ml-3 w-6 h-6 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                </Button>
            </div>
          </div>
        </Card>
      </div>

      <div className="flex justify-center pb-12">
        <button onClick={() => { playAction(); onBack(); }} className="rounded-full px-10 py-3 text-zinc-500 hover:text-white transition-all uppercase tracking-[0.3em] text-[10px] font-black ring-1 ring-zinc-800/50 bg-zinc-900/20 hover:bg-zinc-900/50">{t.returnDashboard}</button>
      </div>
    </motion.div>
  );
};