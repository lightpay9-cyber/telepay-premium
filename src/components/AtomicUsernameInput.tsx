import React, { useState, KeyboardEvent, ClipboardEvent } from 'react';
import { X, UserPlus } from 'lucide-react';
import { motion } from 'framer-motion';
import { cn } from './ui'; 

interface AtomicUsernameInputProps {
  value: string[];
  onChange: (usernames: string[]) => void;
  placeholder?: string;
  className?: string;
  isDarkMode?: boolean;
}

export const AtomicUsernameInput: React.FC<AtomicUsernameInputProps> = ({
  value,
  onChange,
  placeholder = "Enter username...",
  className,
  isDarkMode = true, 
}) => {
  const [inputValue, setInputValue] = useState('');

  const addUsername = (name: string) => {
    const trimmed = name.trim().replace(/^@/, '');
    if (trimmed && !value.includes(trimmed)) {
      onChange([...value, trimmed]);
    }
    setInputValue('');
  };

  const removeUsername = (index: number) => {
    const newValue = [...value];
    newValue.splice(index, 1);
    onChange(newValue);
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' || e.key === ',') {
      e.preventDefault();
      addUsername(inputValue);
    } else if (e.key === 'Backspace' && !inputValue && value.length > 0) {
      removeUsername(value.length - 1);
    }
  };

  const handlePaste = (e: ClipboardEvent<HTMLInputElement>) => {
    e.preventDefault();
    const pasteData = e.clipboardData.getData('text');
    const nl = String.fromCharCode(10);
    const names = pasteData.split(',').flatMap(item => item.split(nl)).map(n => n.trim().replace(/^@/, '')).filter(Boolean);
    const uniqueNames = Array.from(new Set([...value, ...names]));
    onChange(uniqueNames);
  };

  return (
    <div className={cn(
      "flex flex-wrap gap-2 p-3 rounded-xl focus-within:ring-2 focus-within:ring-blue-500/50 transition-all min-h-[60px] select-none",
      isDarkMode 
        ? "bg-zinc-900/50 border border-zinc-800" 
        : "bg-zinc-50 border border-zinc-200",
      className
    )}>
      {value.map((username, index) => (
        <span 
          key={index} 
          className="flex items-center gap-1 bg-blue-600/20 text-blue-500 dark:text-blue-400 px-3 py-1 rounded-full text-sm font-bold animate-in fade-in zoom-in duration-200"
        >
          @{username}
          <motion.button 
            whileTap={{ scale: 0.8 }}
            type="button"
            onClick={() => removeUsername(index)}
            className="hover:text-blue-600 dark:hover:text-blue-300 transition-colors p-0.5"
          >
            <X className="w-3 h-3" />
          </motion.button>
        </span>
      ))}
      <div className="flex-1 min-w-[120px] flex items-center gap-2">
        <UserPlus className={cn("w-4 h-4 shrink-0", isDarkMode ? "text-zinc-600" : "text-zinc-400")} />
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyDown={handleKeyDown}
          onPaste={handlePaste}
          onBlur={() => inputValue && addUsername(inputValue)}
          placeholder={value.length === 0 ? placeholder : ""}
          className={cn(
            "w-full bg-transparent border-none outline-none text-sm placeholder:transition-opacity",
            isDarkMode 
              ? "text-zinc-100 placeholder:text-zinc-600" 
              : "text-zinc-900 placeholder:text-zinc-400"
          )}
        />
      </div>
    </div>
  );
};