import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Home as HomeIcon, 
  ShieldCheck, 
  ArrowLeft, 
  Globe,
  MessageCircle,
  Star,
  ExternalLink,
  Moon,
  Sun,
  ChevronRight,
  BadgeCheck,
  Sparkles,
  ArrowRight,
  Info,
  ShoppingBag,
  User as UserIcon,
  Zap,
  CheckCircle2,
  Headset,
  Send,
  RefreshCw,
  Users
} from 'lucide-react';
import { Toaster, toast } from 'sonner';
import { Language, Plan } from './types';
import { translations } from './constants/translations';
import { Button, Card, cn } from './components/ui';
import { Intro } from './components/Intro';
import { useSound } from './hooks/useSound';
import { AtomicUsernameInput } from './components/AtomicUsernameInput';
import { PaymentMethods } from './components/PaymentMethods';
import { AboutLightPay } from './components/AboutLightPay';
import { Profile } from './components/Profile';
import { ServicePolicy } from './components/ServicePolicy';

const LOGO_URL = "https://storage.googleapis.com/dala-prod-public-storage/attachments/3376547e-6e69-4bcb-9dc7-7e2e40ac9e49/1774920206445_file_00000000957071f59c3fbd6726061d23.png";
const DASHBOARD_BG = "https://storage.googleapis.com/dala-prod-public-storage/generated-images/593e758b-acb6-4dde-bab3-d5071dea62a0/dashboard-bg-66bf7c78-1774918844322.webp";
const BG_PATTERN = "https://storage.googleapis.com/dala-prod-public-storage/generated-images/593e758b-acb6-4dde-bab3-d5071dea62a0/professional-dark-background-fbe8306d-1774791086277.webp";

const PLANS: Plan[] = [
  { id: '1y', title: 'Telegram Premium', duration: '1 Year', price: 6600 },
  { id: '6m', title: 'Telegram Premium', duration: '6 Months', price: 3700 },
  { id: '3m', title: 'Telegram Premium', duration: '3 Months', price: 2700 },
];

const ACCOUNT_NAME = "Abas Husiya Sheymo";
const PHONE_NUMBER_PRIMARY = "+251930256066";
const PHONE_NUMBER_MPESA = "+251712977930";

const PAYMENT_METHODS = [
  { id: 'telebirr', nameKey: 'telebirr', number: PHONE_NUMBER_PRIMARY, color: 'blue' },
  { id: 'mpesa', nameKey: 'mpesa', number: PHONE_NUMBER_MPESA, color: 'red' },
  { id: 'cbebirr', nameKey: 'cbebirr', number: PHONE_NUMBER_PRIMARY, color: 'blue' },
  { id: 'awash', nameKey: 'awash', number: PHONE_NUMBER_PRIMARY, color: 'blue' },
  { id: 'ebirr', nameKey: 'ebirr', number: PHONE_NUMBER_PRIMARY, color: 'blue' },
  { id: 'halalpay', nameKey: 'halalpay', number: PHONE_NUMBER_PRIMARY, color: 'blue' },
  { id: 'yaya', nameKey: 'yaya', number: PHONE_NUMBER_PRIMARY, color: 'blue' },
  { id: 'binget', nameKey: 'binget', number: PHONE_NUMBER_PRIMARY, color: 'blue' },
  { id: 'kacha', nameKey: 'kacha', number: PHONE_NUMBER_PRIMARY, color: 'blue' },
];

declare global {
  interface Window {
    Telegram?: {
      WebApp?: {
        openProtoBrowser: (url: string) => void;
        ready: () => void;
        expand: () => void;
        openTelegramLink: (url: string) => void;
      };
    };
  }
}

type Page = 'home' | 'shop' | 'details' | 'payment' | 'confirm' | 'about' | 'policy' | 'profile';

export default function App() {
  const [lang, setLang] = useState<Language>('EN');
  const [page, setPage] = useState<Page>('home');
  const [selectedPlan, setSelectedPlan] = useState<Plan | null>(null);
  const [showIntro, setShowIntro] = useState(true);
  const [isDarkMode, setIsDarkMode] = useState(true);
  const [usernames, setUsernames] = useState<string[]>([]);
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);

  const { playClick, playAction, playSuccess, playCopy, playToggle } = useSound();

  useEffect(() => {
    if (window.Telegram?.WebApp) {
      window.Telegram.WebApp.ready();
      window.Telegram.WebApp.expand();
    }
  }, []);

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  const t = translations[lang];

  const handleCopy = async (text: string, index?: number) => {
    try {
      playCopy();
      let successful = false;

      if (navigator.clipboard && window.isSecureContext) {
        try {
          await navigator.clipboard.writeText(text);
          successful = true;
        } catch (err) {
          console.error('Clipboard API failed', err);
        }
      }

      if (!successful) {
        const textArea = document.createElement("textarea");
        textArea.value = text;
        textArea.style.position = "fixed";
        textArea.style.left = "-9999px";
        textArea.style.top = "0";
        textArea.style.opacity = "0";
        textArea.setAttribute('readonly', '');
        document.body.appendChild(textArea);
        textArea.focus();
        textArea.select();
        const range = document.createRange();
        range.selectNodeContents(textArea);
        const selection = window.getSelection();
        if (selection) {
          selection.removeAllRanges();
          selection.addRange(range);
        }
        textArea.setSelectionRange(0, 999999);
        try {
          successful = document.execCommand('copy');
        } catch (err) {
          console.error('execCommand failed:', err);
        }
        document.body.removeChild(textArea);
      }

      if (successful) {
        if (index !== undefined) {
          setCopiedIndex(index);
          setTimeout(() => setCopiedIndex(null), 2000);
        }
        toast.success(t.copied);
      } else {
        throw new Error('All copy methods failed');
      }
    } catch (err) {
      console.error('Final copy failure:', err);
      toast.error(lang === 'EN' ? "Failed to copy. Please copy manually." : "Garagalchuun dadhabameera. Maaloo ofii keetii garagalchi.");
    }
  };

  const handlePageChange = (newPage: Page, sound: 'click' | 'action' | 'success' = 'click') => {
    window.scrollTo(0, 0);
    if (sound === 'action') playAction();
    else if (sound === 'success') playSuccess();
    else playClick();
    setPage(newPage);
  };

  const openTelegramLink = (url: string) => {
    playAction();
    if (window.Telegram?.WebApp) {
      window.Telegram.WebApp.openTelegramLink(url);
    } else {
      window.open(url, '_blank');
    }
  };

  const handleSubmitProof = () => {
    if (usernames.length === 0) {
      toast.error(t.enterUsernameError);
      return;
    }

    playSuccess();
    
    const formattedUsernames = usernames.map(u => u.startsWith('@') ? u : `@${u}`).join(', ');
    const msg = `🔔 NEW PAYMENT PROOF

🆔 Telegram(s): ${formattedUsernames}
💎 Plan: ${selectedPlan?.duration || ""} ${selectedPlan?.title || ""}

I am sending the payment screenshot below.`;
    
    const supportUrl = "https://t.me/LightPay_support?text=" + encodeURIComponent(msg);
    
    if (window.Telegram?.WebApp) {
      window.Telegram.WebApp.openTelegramLink(supportUrl);
    } else {
      window.open(supportUrl, '_blank');
    }
    toast.success(t.openingChat);
  };

  const PageWrapper = ({ children }: { children: React.ReactNode }) => (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      className="w-full max-w-md mx-auto px-4 pb-32 pt-6"
    >
      {children}
    </motion.div>
  );

  const toggleTheme = () => {
    playToggle();
    setIsDarkMode(!isDarkMode);
  };

  const toggleLang = () => {
    playToggle();
    setLang(l => l === 'EN' ? 'AO' : 'EN');
  };

  const navItems = [
    { id: 'home', label: t.home, icon: HomeIcon },
    { id: 'shop', label: 'Premium', icon: ShoppingBag, isActive: (page === 'shop' || page === 'confirm' || page === 'details' || page === 'payment') },
    { id: 'policy', label: 'Policy', icon: ShieldCheck },
    { id: 'about', label: t.about, icon: Info },
    { id: 'profile', label: t.profile, icon: UserIcon },
  ];

  const HomeActionItem = ({ icon: Icon, label, onClick, color = "blue", sublabel }: any) => (
    <Card 
      isClickable
      onClick={onClick}
      className={cn(
        "group p-1 border transition-all duration-300 overflow-hidden rounded-2xl relative",
        isDarkMode ? "bg-zinc-900/60 border-zinc-800 hover:border-blue-500/50" : "bg-white border-zinc-200 hover:border-blue-500/30 shadow-sm"
      )}
    >
      <div className="flex items-center gap-4 p-4 relative z-10">
        <div className={cn(
          "w-12 h-12 rounded-xl flex items-center justify-center shadow-lg transition-transform duration-500 group-hover:scale-110",
          color === "blue" ? "bg-blue-600 text-white shadow-blue-600/20" : 
          color === "green" ? "bg-green-600 text-white shadow-green-600/20" :
          color === "purple" ? "bg-purple-600 text-white shadow-purple-600/20" :
          "bg-zinc-700 text-white shadow-zinc-600/20"
        )}>
          <Icon className="w-6 h-6" />
        </div>
        <div className="flex-1">
          <h3 className="font-black text-lg tracking-tight leading-tight">{label}</h3>
          {sublabel && <p className={cn("text-[10px] font-bold uppercase tracking-widest opacity-50", isDarkMode ? "text-zinc-400" : "text-zinc-500")}>{sublabel}</p>}
        </div>
        <ChevronRight className="w-5 h-5 text-zinc-400 group-hover:translate-x-1 transition-transform" />
      </div>
    </Card>
  );

  return (
    <div className={cn(
      "min-h-screen font-sans selection:bg-blue-600/30 transition-colors duration-300",
      isDarkMode ? "bg-zinc-950 text-zinc-50" : "bg-zinc-50 text-zinc-900"
    )}>
      <Toaster position="top-center" expand={true} richColors theme={isDarkMode ? 'dark' : 'light'} />
      
      <AnimatePresence mode="wait">
        {showIntro && (
          <Intro lang={lang} onComplete={() => setShowIntro(false)} />
        )}
      </AnimatePresence>

      {!showIntro && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          <header className={cn(
            "sticky top-0 z-50 backdrop-blur-xl border-b transition-colors duration-300",
            isDarkMode ? "bg-zinc-950/80 border-zinc-800" : "bg-white/80 border-zinc-200"
          )}>
            <div className="max-w-md mx-auto px-4 py-3 flex items-center justify-between">
              <motion.div 
                whileTap={{ scale: 0.95 }}
                className="flex items-center gap-3 cursor-pointer" 
                onClick={() => handlePageChange('home')}
              >
                <img src={LOGO_URL} alt="LightPay" className="w-10 h-10 object-contain rounded-lg shadow-sm" />
                <div>
                  <h1 className="text-lg font-black tracking-tighter text-blue-500 leading-tight">
                    LightPay
                  </h1>
                  <p className={cn(
                    "text-[9px] font-black uppercase tracking-[0.2em] leading-none opacity-60",
                    isDarkMode ? "text-zinc-300" : "text-zinc-500"
                  )}>{t.branding}</p>
                </div>
              </motion.div>
              <div className="flex items-center gap-2">
                <motion.button 
                  whileTap={{ scale: 0.85, rotate: 15 }}
                  onClick={toggleTheme}
                  aria-label="Toggle Theme"
                  className={cn(
                    "p-2.5 rounded-full transition-all",
                    isDarkMode ? "bg-zinc-800 text-yellow-400 hover:bg-zinc-700" : "bg-white text-zinc-600 shadow-sm border border-zinc-200"
                  )}
                >
                  {isDarkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
                </motion.button>
                <motion.button 
                  whileTap={{ scale: 0.9, x: 2 }}
                  onClick={toggleLang}
                  className={cn(
                    "flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-black transition-all",
                    isDarkMode ? "bg-zinc-800 text-white" : "bg-white text-zinc-900 shadow-sm border border-zinc-200"
                  )}
                >
                  <Globe className="w-3.5 h-3.5 text-blue-500" />
                  {lang}
                </motion.button>
              </div>
            </div>
          </header>

          <main>
            <AnimatePresence mode="wait">
              {page === 'home' && (
                <PageWrapper key="home">
                  <div className="relative mb-6 mt-2 overflow-hidden rounded-[2.5rem] flex flex-col items-center text-center">
                    <motion.div
                      initial={{ scale: 0.8, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{ duration: 0.8, ease: "easeOut" }}
                      className="relative w-64 h-64 mb-6"
                    >
                      <div className="absolute inset-0 bg-blue-500/20 blur-3xl rounded-full" />
                      <img src={LOGO_URL} alt="LightPay" className="relative z-10 w-full h-full object-contain rounded-[2rem] shadow-2xl" />
                    </motion.div>
                    
                    <div className="space-y-1 mb-8">
                      <h2 className="text-3xl font-black tracking-tighter">LightPay</h2>
                      <p className={cn("text-xs font-bold uppercase tracking-[0.2em] opacity-60", isDarkMode ? "text-zinc-400" : "text-zinc-500")}>
                        {t.branding}
                      </p>
                    </div>
                  </div>

                  <div className="space-y-3 px-2">
                    <HomeActionItem 
                      icon={Star} 
                      label={t.premiumPlans} 
                      sublabel={t.buyNow}
                      color="blue"
                      onClick={() => handlePageChange('shop', 'action')} 
                    />
                    <HomeActionItem 
                      icon={Users} 
                      label="Join community" 
                      sublabel="@LightPay"
                      color="purple"
                      onClick={() => openTelegramLink('https://t.me/LightPay')} 
                    />
                    <HomeActionItem 
                      icon={Headset} 
                      label="Get support" 
                      sublabel={t.support}
                      color="green"
                      onClick={() => openTelegramLink('https://t.me/LightPay_support')} 
                    />
                    <HomeActionItem 
                      icon={Zap} 
                      label="Direct" 
                      sublabel="Direct Orders"
                      color="blue"
                      onClick={() => openTelegramLink('https://t.me/LightPay_support')} 
                    />
                    <HomeActionItem 
                      icon={RefreshCw} 
                      label="Update Now" 
                      sublabel="Check for updates"
                      color="zinc"
                      onClick={() => {
                        toast.info("You are on the latest version!");
                        playAction();
                      }} 
                    />
                  </div>

                  <div className="mt-10 flex justify-center items-center gap-8 opacity-40">
                    <div className="flex flex-col items-center gap-1">
                      <CheckCircle2 className="w-5 h-5 text-green-500" />
                      <span className="text-[10px] font-black tracking-widest uppercase">Secure</span>
                    </div>
                    <div className="flex flex-col items-center gap-1">
                      <Zap className="w-5 h-5 text-blue-500" />
                      <span className="text-[10px] font-black tracking-widest uppercase">Fast</span>
                    </div>
                    <div className="flex flex-col items-center gap-1">
                      <ShieldCheck className="w-5 h-5 text-blue-500" />
                      <span className="text-[10px] font-black tracking-widest uppercase">Trusted</span>
                    </div>
                  </div>
                </PageWrapper>
              )}

              {page === 'about' && (
                <PageWrapper key="about">
                   <AboutLightPay 
                    lang={lang} 
                    isDarkMode={isDarkMode} 
                    onBuyNow={() => handlePageChange('shop', 'action')} 
                  />
                </PageWrapper>
              )}

              {page === 'shop' && (
                <PageWrapper key="shop">
                  <div className="mb-10 text-center">
                    <h2 className="text-4xl font-black tracking-tighter mb-2">{t.premiumPlans}</h2>
                    <p className={cn("text-sm font-bold opacity-70", isDarkMode ? "text-zinc-400" : "text-zinc-500")}>{t.chooseDuration}</p>
                  </div>
                  <div className="space-y-4">
                    {PLANS.map((plan) => (
                      <Card 
                        key={plan.id} 
                        isClickable
                        className={cn(
                          "group relative transition-all duration-300 border overflow-visible rounded-[2.5rem]",
                          plan.id === '1y' ? "border-blue-500/50 ring-4 ring-blue-500/10" : "border-zinc-200 dark:border-zinc-800",
                          isDarkMode ? "bg-zinc-900/40 hover:bg-zinc-900" : "bg-white hover:bg-zinc-50 shadow-sm"
                        )}
                        onClick={() => {
                          setSelectedPlan(plan);
                          handlePageChange('details', 'action');
                        }}
                      >
                        {plan.id === '1y' && (
                          <div className="absolute -top-3 right-6 z-10">
                            <div className="bg-blue-600 text-white px-4 py-1.5 rounded-full shadow-lg flex items-center gap-1.5">
                              <BadgeCheck className="w-4 h-4" />
                              <span className="text-[10px] font-black uppercase tracking-tight">{t.verifyStatus}</span>
                            </div>
                          </div>
                        )}
                        <div className="p-6 flex justify-between items-center">
                          <div className="flex items-center gap-5">
                            <div className={cn("w-14 h-14 rounded-2xl flex items-center justify-center shrink-0 shadow-inner", isDarkMode ? "bg-blue-500/10" : "bg-blue-50 shadow-sm")}>
                              <Star className="w-7 h-7 text-blue-500 fill-blue-500" />
                            </div>
                            <div>
                              <h3 className="font-black text-2xl leading-none tracking-tighter">{plan.duration}</h3>
                              <p className={cn("text-sm font-bold opacity-60", isDarkMode ? "text-zinc-400" : "text-zinc-500")}>{plan.title}</p>
                            </div>
                          </div>
                          <div className="bg-blue-600 text-white p-3 rounded-2xl shadow-lg shadow-blue-600/20 group-hover:scale-105 transition-transform">
                            <ChevronRight className="w-6 h-6" />
                          </div>
                        </div>
                      </Card>
                    ))}
                  </div>
                </PageWrapper>
              )}

              {page === 'details' && selectedPlan && (
                <PageWrapper key="details">
                  <motion.button 
                    whileTap={{ x: -5 }}
                    onClick={() => handlePageChange('shop')} 
                    className={cn("mb-6 flex items-center gap-2 font-bold text-sm transition-colors", isDarkMode ? "text-zinc-400 hover:text-white" : "text-zinc-500 hover:text-zinc-900")}
                  >
                    <ArrowLeft className="w-4 h-4" /> {t.premiumPlans}
                  </motion.button>
                  <Card className={cn("p-10 text-center rounded-[3rem] border-none shadow-2xl", isDarkMode ? "bg-zinc-900 ring-1 ring-white/10" : "bg-white shadow-xl")}>
                    <div className={cn("w-24 h-24 rounded-[2rem] flex items-center justify-center mx-auto mb-8 shadow-inner", isDarkMode ? "bg-blue-500/10" : "bg-blue-50")}>
                      <Star className="w-12 h-12 text-blue-500 fill-blue-500" />
                    </div>
                    <h2 className="text-3xl font-black mb-1 tracking-tighter">{selectedPlan.duration}</h2>
                    <p className="mb-8 font-black uppercase tracking-widest text-xs opacity-60">{selectedPlan.title}</p>
                    
                    <div className={cn("rounded-[2.5rem] p-8 mb-10", isDarkMode ? "bg-zinc-950/80 ring-1 ring-zinc-800" : "bg-zinc-50 border border-zinc-100")}>
                      <p className={cn("text-[10px] uppercase tracking-[0.2em] mb-2 font-black opacity-50", isDarkMode ? "text-zinc-400" : "text-zinc-500")}>{t.totalPrice}</p>
                      <p className="text-5xl font-black text-blue-500">
                        {selectedPlan.price.toLocaleString()} <span className="text-2xl font-black">{t.currency}</span>
                      </p>
                    </div>

                    <Button className="w-full font-black py-7 text-xl bg-blue-600 hover:bg-blue-700 shadow-[0_20px_40px_rgba(37,99,235,0.3)] rounded-[2rem]" size="lg" onClick={() => handlePageChange('payment', 'action')}>
                      {t.proceedToPayment}
                    </Button>
                  </Card>
                </PageWrapper>
              )}

              {page === 'payment' && (
                <PageWrapper key="payment">
                  <motion.button 
                    whileTap={{ x: -5 }}
                    onClick={() => handlePageChange('details')} 
                    className={cn("mb-6 flex items-center gap-2 font-bold text-sm transition-colors", isDarkMode ? "text-zinc-400 hover:text-white" : "text-zinc-500 hover:text-zinc-900")}
                  >
                    <ArrowLeft className="w-4 h-4" /> {t.proceedToPayment}
                  </motion.button>
                  
                  <div className="mb-10 text-center">
                    <div className="flex flex-col items-center mb-6">
                       <div className="bg-blue-600/10 p-4 rounded-full mb-4 ring-1 ring-blue-500/20">
                         <Sparkles className="w-8 h-8 text-blue-500" />
                       </div>
                       <h2 className="text-3xl font-black tracking-tighter mb-2">{t.paymentMethods}</h2>
                       <p className={cn("text-sm font-bold", isDarkMode ? "text-zinc-400" : "text-zinc-500")}>
                         {t.clickToCopy}
                       </p>
                    </div>
                  </div>

                  <PaymentMethods 
                    lang={lang}
                    isDarkMode={isDarkMode}
                    accountName={ACCOUNT_NAME}
                    methods={PAYMENT_METHODS}
                    onCopy={handleCopy}
                    copiedIndex={copiedIndex}
                  />

                  <div className="mt-10">
                    <Button 
                      className="w-full font-black py-8 text-xl bg-blue-600 hover:bg-blue-700 shadow-[0_20px_50px_rgba(37,99,235,0.4)] rounded-[2rem] flex items-center justify-center gap-3"
                      size="lg" 
                      onClick={() => handlePageChange('confirm', 'success')}
                    >
                      {t.iHavePaid}
                      <ArrowRight className="w-6 h-6" />
                    </Button>
                  </div>
                </PageWrapper>
              )}

              {page === 'confirm' && (
                <PageWrapper key="confirm">
                  <motion.button 
                    whileTap={{ x: -5 }}
                    onClick={() => handlePageChange('payment')} 
                    className={cn("mb-6 flex items-center gap-2 font-bold text-sm transition-colors", isDarkMode ? "text-zinc-400 hover:text-white" : "text-zinc-500 hover:text-zinc-900")}
                  >
                    <ArrowLeft className="w-4 h-4" /> {t.iHavePaid}
                  </motion.button>
                  
                  <Card className={cn("relative py-14 border-none ring-1 ring-white/10 shadow-2xl overflow-hidden bg-black text-white rounded-[3rem]")}>
                    <div className="absolute inset-0 opacity-10 pointer-events-none" style={{ backgroundImage: "url(" + BG_PATTERN + ")", backgroundSize: 'cover', backgroundPosition: 'center' }} />
                    <div className="relative z-10 px-8 text-center">
                      <div className="mb-12">
                        <div className="relative w-36 h-36 mx-auto mb-8 group transition-transform duration-700 hover:scale-105">
                          <div className={cn("absolute -inset-4 bg-blue-600/20 blur-2xl rounded-[3rem]")} />
                          <div className="relative w-full h-full bg-white rounded-none ring-4 ring-blue-500/20 shadow-2xl overflow-hidden flex items-center justify-center">
                            <img src={LOGO_URL} alt="LightPay" className="w-full h-full object-cover" />
                          </div>
                          <Sparkles className="absolute -top-4 -right-4 w-10 h-10 text-blue-500 animate-pulse" />
                        </div>
                        <p className="text-blue-500 text-[10px] font-black uppercase tracking-[0.4em] mb-2">{t.shineTagline}</p>
                        <p className="text-zinc-400 text-xs font-medium leading-relaxed max-w-[240px] mx-auto opacity-80">
                          {t.instructionText}
                        </p>
                      </div>

                      <div className="space-y-6 text-left">
                        <div>
                          <label className="text-[10px] font-black uppercase tracking-widest text-zinc-500 mb-2 block ml-1">{t.telegramUsername}</label>
                          <AtomicUsernameInput value={usernames} onChange={setUsernames} placeholder={t.usernamePlaceholder} isDarkMode={true} />
                        </div>
                      </div>

                      <div className="mt-12">
                          <Button 
                            className="w-full font-black py-7 text-xl bg-blue-600 hover:bg-blue-700 shadow-[0_20px_40px_rgba(37,99,235,0.3)] group rounded-[2rem]"
                            onClick={handleSubmitProof}
                          >
                            {t.submitApproval}
                            <ExternalLink className="ml-3 w-6 h-6 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                          </Button>
                      </div>
                    </div>
                  </Card>
                </PageWrapper>
              )}

              {page === 'policy' && (
                <PageWrapper key="policy">
                  <ServicePolicy lang={lang} isDarkMode={isDarkMode} />
                </PageWrapper>
              )}

              {page === 'profile' && (
                <PageWrapper key="profile">
                  <Profile lang={lang} isDarkMode={isDarkMode} />
                </PageWrapper>
              )}
            </AnimatePresence>
          </main>

          <footer className={cn(
            "fixed bottom-0 left-0 right-0 z-50 backdrop-blur-xl border-t transition-colors duration-300 pb-safe",
            isDarkMode ? "bg-zinc-950/80 border-zinc-800" : "bg-white/80 border-zinc-200"
          )}>
            <div className="max-w-md mx-auto px-1 py-3 flex justify-between items-center pb-8">
              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = item.isActive !== undefined ? item.isActive : page === item.id;
                
                return (
                  <motion.button 
                    key={item.id}
                    whileTap={{ scale: 0.9, y: -2 }}
                    onClick={() => handlePageChange(item.id as Page)} 
                    className={cn(
                      "flex flex-col items-center gap-1.5 p-2 transition-all flex-1 relative",
                      isActive ? "text-blue-500 font-black" : "text-zinc-500 font-bold hover:text-zinc-400"
                    )}
                  >
                    <Icon className={cn("w-5 h-5 transition-transform duration-300", isActive && "scale-110")} />
                    <span className="text-[8px] tracking-tight uppercase whitespace-nowrap">{item.label}</span>
                    {isActive && (
                      <motion.div 
                        layoutId="activeTab"
                        className="absolute -top-3 w-8 h-1 bg-blue-500 rounded-full shadow-[0_0_10px_rgba(37,99,235,0.8)]"
                      />
                    )}
                  </motion.button>
                );
              })}
            </div>
          </footer>
        </motion.div>
      )}
    </div>
  );
}