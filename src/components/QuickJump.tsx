import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Compass, ArrowRight, AlertCircle, CheckCircle2 } from 'lucide-react';
import { parseReference, ParseResult } from '../lib/parseReference';
import { getSurahs } from '../lib/dataLoader';

interface QuickJumpProps {
  onJump?: (surah: number, ayah: number) => void;
  className?: string;
  autoFocus?: boolean;
}

export const QuickJump: React.FC<QuickJumpProps> = ({ onJump, className = '', autoFocus = false }) => {
  const [query, setQuery] = useState('');
  const [result, setResult] = useState<ParseResult | null>(null);
  const [isFocused, setIsFocused] = useState(false);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const navigate = useNavigate();
  const surahs = getSurahs();

  // Listen for global keyboard shortcut 'g' to focus
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Don't trigger if target is an editable input or textarea or has modifier keys
      if (
        e.key.toLowerCase() === 'g' &&
        !e.ctrlKey &&
        !e.metaKey &&
        !e.altKey &&
        !(e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement)
      ) {
        e.preventDefault();
        inputRef.current?.focus();
        inputRef.current?.select();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  useEffect(() => {
    if (autoFocus) {
      inputRef.current?.focus();
    }
  }, [autoFocus]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setQuery(val);
    if (!val.trim()) {
      setResult(null);
      return;
    }
    const res = parseReference(val, surahs);
    setResult(res);
  };

  const handleExecuteJump = () => {
    if (!result || !result.valid) return;
    if (onJump) {
      onJump(result.surah, result.ayahStart);
    } else {
      navigate(`/quran/${result.surah}/${result.ayahStart}`);
    }
    setQuery('');
    setResult(null);
    inputRef.current?.blur();
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && result && result.valid) {
      e.preventDefault();
      handleExecuteJump();
    } else if (e.key === 'Escape') {
      inputRef.current?.blur();
      setIsFocused(false);
    }
  };

  return (
    <div className={`relative ${className}`}>
      <div
        className={`flex items-center gap-2 px-3.5 py-2.5 rounded-2xl border transition-all ${
          isFocused
            ? 'border-brand-green bg-surface-light dark:bg-surface-dark shadow-md ring-2 ring-brand-green/20'
            : 'border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark/90 hover:border-brand-green/50'
        }`}
      >
        <Compass className="w-4 h-4 text-brand-gold shrink-0" />
        <input
          ref={inputRef}
          type="text"
          value={query}
          onChange={handleChange}
          onKeyDown={handleKeyDown}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setTimeout(() => setIsFocused(false), 200)}
          placeholder="Quick jump: e.g. 12:56, Yusuf 56, ۱۲:۵۶ (Press 'g')"
          className="w-full bg-transparent text-xs sm:text-sm text-text-light dark:text-text-dark placeholder-text-mutedLight dark:placeholder-text-mutedDark focus:outline-none"
        />

        {/* 'g' shortcut badge */}
        {!query && (
          <span className="hidden sm:inline-flex items-center justify-center px-1.5 py-0.5 rounded text-[10px] font-mono font-semibold bg-black/5 dark:bg-white/10 text-text-mutedLight dark:text-text-mutedDark border border-border-light dark:border-border-dark">
            g
          </span>
        )}

        {/* Jump action button when valid */}
        {result?.valid && (
          <button
            onClick={handleExecuteJump}
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-xl bg-brand-green text-white text-xs font-semibold hover:bg-brand-greenHover transition-all shrink-0 animate-in fade-in"
          >
            <span>Jump</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        )}
      </div>

      {/* Floating feedback preview */}
      {query.trim() && result && (
        <div className="absolute top-full left-0 right-0 mt-1.5 p-3 rounded-2xl border border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark shadow-lg z-30 text-xs animate-in fade-in slide-in-from-top-1">
          {result.valid ? (
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                <span className="font-semibold text-text-light dark:text-text-dark">
                  Surah {result.surahMeta.nameTransliterated} ({result.surahMeta.nameEnglish}) • Ayah {result.ayahStart}
                  {result.ayahEnd ? ` to ${result.ayahEnd}` : ''}
                </span>
                <span className="font-arabic text-brand-green dark:text-emerald-400 font-bold" dir="rtl">
                  {result.surahMeta.nameArabic}
                </span>
              </div>
              <span className="text-[10px] text-text-mutedLight dark:text-text-mutedDark font-mono">
                Press Enter ↵
              </span>
            </div>
          ) : (
            <div className="flex items-center gap-2 text-rose-500 dark:text-rose-400">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{result.error}</span>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
