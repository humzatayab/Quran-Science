import React from 'react';
import { Minus, Plus, Type } from 'lucide-react';
import { useSettings } from '../hooks/useSettings';

interface FontSizeControlProps {
  type: 'arabic' | 'translation';
  label?: string;
}

export const FontSizeControl: React.FC<FontSizeControlProps> = ({ type, label }) => {
  const {
    arabicFontSize,
    translationFontSize,
    setArabicFontSize,
    setTranslationFontSize,
  } = useSettings();

  const isArabic = type === 'arabic';
  const currentSize = isArabic ? arabicFontSize : translationFontSize;
  const setSize = isArabic ? setArabicFontSize : setTranslationFontSize;
  const min = isArabic ? 22 : 13;
  const max = isArabic ? 48 : 26;
  const step = 2;

  const handleDecrease = () => {
    if (currentSize > min) {
      setSize(currentSize - step);
    }
  };

  const handleIncrease = () => {
    if (currentSize < max) {
      setSize(currentSize + step);
    }
  };

  return (
    <div className="flex items-center justify-between gap-3 py-1">
      <div className="flex items-center gap-2">
        <Type className="w-4 h-4 text-text-mutedLight dark:text-text-mutedDark" />
        <span className="text-sm font-medium text-text-light dark:text-text-dark">
          {label || (isArabic ? 'Arabic Text Size' : 'Translation Text Size')}
        </span>
      </div>

      <div className="flex items-center gap-1.5 bg-black/5 dark:bg-white/10 rounded-lg p-0.5 border border-black/5 dark:border-white/10">
        <button
          onClick={handleDecrease}
          disabled={currentSize <= min}
          aria-label="Decrease font size"
          className="p-1.5 rounded-md hover:bg-white dark:hover:bg-[#1A211D] disabled:opacity-40 disabled:hover:bg-transparent text-text-light dark:text-text-dark transition-all"
        >
          <Minus className="w-3.5 h-3.5" />
        </button>
        <span className="w-10 text-center text-xs font-mono font-semibold text-text-light dark:text-text-dark">
          {currentSize}px
        </span>
        <button
          onClick={handleIncrease}
          disabled={currentSize >= max}
          aria-label="Increase font size"
          className="p-1.5 rounded-md hover:bg-white dark:hover:bg-[#1A211D] disabled:opacity-40 disabled:hover:bg-transparent text-text-light dark:text-text-dark transition-all"
        >
          <Plus className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
};
