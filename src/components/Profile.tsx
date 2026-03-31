import React from 'react';
import { motion } from 'framer-motion';
import { 
  User, 
  Settings, 
  LogOut, 
  ShieldCheck, 
  CreditCard, 
  Bell, 
  ChevronRight,
  Camera,
  Star
} from 'lucide-react';
import { cn, Card, Button } from './ui';
import { Language } from '../types';
import { translations } from '../constants/translations';

interface ProfileProps {
  lang: Language;
  isDarkMode: boolean;
}

const AVATAR_URL = "https://storage.googleapis.com/dala-prod-public-storage/generated-images/593e758b-acb6-4dde-bab3-d5071dea62a0/profile-avatar-placeholder-a41f08cd-1774918490319.webp";
const PROFILE_BG = "https://storage.googleapis.com/dala-prod-public-storage/generated-images/593e758b-acb6-4dde-bab3-d5071dea62a0/profile-background-e3677c58-1774918489580.webp";

export function Profile({ lang, isDarkMode }: ProfileProps) {
  const t = translations[lang];

  const menuItems = [
    { id: 'orders', label: t.activePlans, icon: <CreditCard className="w-5 h-5" />, color: 'bg-blue-500' },
    { id: 'settings', label: t.settings, icon: <Settings className="w-5 h-5" />, color: 'bg-zinc-500' },
    { id: 'notifications', label: 'Notifications', icon: <Bell className="w-5 h-5" />, color: 'bg-amber-500' },
    { id: 'security', label: 'Security', icon: <ShieldCheck className="w-5 h-5" />, color: 'bg-green-500' },
  ];

  return (
    <div className="space-y-6">
      {/* Profile Header */}
      <Card className={cn(
        "relative overflow-hidden border-none rounded-[3rem] shadow-2xl pb-10",
        isDarkMode ? "bg-zinc-900" : "bg-white"
      )}>
        <div 
          className="h-32 w-full bg-cover bg-center"
          style={{ backgroundImage: `url(${PROFILE_BG})` }}
        />
        <div className="px-8 -mt-16 flex flex-col items-center">
          <div className="relative group">
            <div className="w-32 h-32 rounded-full border-4 border-zinc-950 overflow-hidden shadow-2xl">
              <img src={AVATAR_URL} alt="Avatar" className="w-full h-full object-cover" />
            </div>
            <button className="absolute bottom-1 right-1 bg-blue-600 p-2.5 rounded-full text-white shadow-lg border-4 border-zinc-950 hover:scale-110 transition-transform">
              <Camera className="w-4 h-4" />
            </button>
          </div>
          
          <div className="mt-4 text-center">
            <h2 className="text-3xl font-black tracking-tighter">Guest User</h2>
            <div className="flex items-center justify-center gap-2 mt-1">
              <div className="bg-blue-500/10 px-3 py-1 rounded-full flex items-center gap-1.5">
                <Star className="w-3.5 h-3.5 text-blue-500 fill-current" />
                <span className="text-[10px] font-black text-blue-500 uppercase tracking-widest">Premium Member</span>
              </div>
            </div>
          </div>
        </div>
      </Card>

      {/* Stats or Quick Info */}
      <div className="grid grid-cols-2 gap-4">
        <Card className={cn(
          "p-6 rounded-[2.5rem] text-center border-none shadow-sm",
          isDarkMode ? "bg-zinc-900 ring-1 ring-white/5" : "bg-zinc-50"
        )}>
          <p className="text-[10px] font-black uppercase tracking-widest text-zinc-500 mb-1">Joined</p>
          <p className="text-lg font-black">Jan 2024</p>
        </Card>
        <Card className={cn(
          "p-6 rounded-[2.5rem] text-center border-none shadow-sm",
          isDarkMode ? "bg-zinc-900 ring-1 ring-white/5" : "bg-zinc-50"
        )}>
          <p className="text-[10px] font-black uppercase tracking-widest text-zinc-500 mb-1">Status</p>
          <p className="text-lg font-black text-green-500">Active</p>
        </Card>
      </div>

      {/* Menu List */}
      <div className="space-y-3">
        {menuItems.map((item) => (
          <motion.div
            key={item.id}
            whileTap={{ scale: 0.98 }}
            className={cn(
              "p-4 rounded-[2rem] flex items-center gap-4 cursor-pointer transition-all",
              isDarkMode ? "bg-zinc-900/50 hover:bg-zinc-900 ring-1 ring-white/5" : "bg-white shadow-sm border border-zinc-100 hover:bg-zinc-50"
            )}
          >
            <div className={cn("w-10 h-10 rounded-xl flex items-center justify-center text-white", item.color)}>
              {item.icon}
            </div>
            <span className="flex-1 font-bold">{item.label}</span>
            <ChevronRight className="w-5 h-5 opacity-30" />
          </motion.div>
        ))}
      </div>

      {/* Logout Button */}
      <Button 
        variant="ghost"
        className="w-full py-7 rounded-[2rem] border-2 border-dashed border-red-500/20 text-red-500 font-black hover:bg-red-500/5 transition-all"
      >
        <LogOut className="w-5 h-5 mr-3" />
        {t.logout}
      </Button>
    </div>
  );
}