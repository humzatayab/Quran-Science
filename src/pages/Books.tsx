import React, { useMemo, useState } from 'react';
import {
  Search,
  Library,
  BookOpen,
  ExternalLink,
  Globe,
  ChevronDown,
  ChevronUp,
  FileText,
} from 'lucide-react';
import { PageHeroBanner } from '../components/PageHeroBanner';
import booksData from '../data/books.json';

type BookCategory = 'tafseer' | 'hadith' | 'classical-hadith' | 'sunnah' | 'islamic';

interface BookVolume {
  label: string;
  lang?: string;
  pdfUrl: string;
}

interface BookEntry {
  id: string;
  titleEn: string;
  titleUr: string;
  titleRomanUr: string;
  author: string;
  category: BookCategory;
  coverImage?: string;
  description: string;
  volumes: BookVolume[];
}

const CATEGORY_LABELS: Record<BookCategory | 'all', { en: string; ur: string; romanUr: string }> = {
  all: { en: 'All Books', ur: 'تمام کتب', romanUr: 'Sab Books' },
  tafseer: { en: 'Quran & Tafseer', ur: 'قرآن و تفاسیر', romanUr: 'Quran & Tafseer' },
  hadith: { en: 'Sihah Sittah & Core Hadith', ur: 'صحاحِ ستہ و بنیادی احادیث', romanUr: 'Sihah Sittah & Hadith' },
  'classical-hadith': { en: 'Classical Hadith & Sharh', ur: 'دیگر کتبِ حدیث و شروحات', romanUr: 'Classical Hadith' },
  sunnah: { en: 'Sunnat & Azkaar', ur: 'سنت طریقے و اذکار', romanUr: 'Sunnat & Azkaar' },
  islamic: { en: 'Seerah & Research', ur: 'سیرت و تحقیقی کتب', romanUr: 'Seerah & Islamic' },
};

const CATEGORY_BADGE_CLASS: Record<BookCategory, string> = {
  tafseer: 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/30',
  hadith: 'bg-amber-500/15 text-amber-800 dark:text-amber-300 border-amber-500/30',
  'classical-hadith': 'bg-purple-500/15 text-purple-700 dark:text-purple-300 border-purple-500/30',
  sunnah: 'bg-teal-500/15 text-teal-700 dark:text-teal-300 border-teal-500/30',
  islamic: 'bg-blue-500/15 text-blue-700 dark:text-blue-300 border-blue-500/30',
};

const BookCard: React.FC<{
  book: BookEntry;
  langMode: 'roman' | 'ur' | 'en';
}> = ({ book, langMode }) => {
  const [selectedVolIdx, setSelectedVolIdx] = useState(0);
  const [showAllVols, setShowAllVols] = useState(false);
  const [imgError, setImgError] = useState(false);

  const selectedVol = book.volumes[selectedVolIdx] || book.volumes[0];
  const displayTitle =
    langMode === 'ur' ? book.titleUr : langMode === 'en' ? book.titleEn : book.titleRomanUr;

  return (
    <article className="rounded-2xl border border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark overflow-hidden shadow-xs hover:border-brand-green/60 hover:shadow-md transition-all flex flex-col justify-between">
      {/* Cover Header */}
      <div>
        <div className="relative h-44 w-full bg-gradient-to-br from-[#0b231a] via-[#133829] to-[#1f1a0d] flex items-center justify-center overflow-hidden p-4 border-b border-border-light/60 dark:border-border-dark/60">
          {book.coverImage && !imgError ? (
            <img
              src={book.coverImage}
              alt={book.titleEn}
              loading="lazy"
              onError={() => setImgError(true)}
              className="max-h-36 w-auto object-contain rounded-lg shadow-lg transition-transform duration-300 hover:scale-105"
            />
          ) : (
            <div className="w-28 h-36 rounded-lg border-2 border-amber-400/50 bg-gradient-to-b from-emerald-900 to-emerald-950 shadow-xl flex flex-col items-center justify-center p-2.5 text-center">
              <BookOpen className="w-6 h-6 text-amber-300 mb-1.5" />
              <span className="font-urdu text-xs text-amber-100 leading-relaxed line-clamp-3" dir="rtl">
                {book.titleUr}
              </span>
            </div>
          )}

          <span
            className={`absolute top-3 left-3 px-2.5 py-0.5 rounded-full text-[10px] font-bold border backdrop-blur-md ${CATEGORY_BADGE_CLASS[book.category]}`}
          >
            {langMode === 'ur'
              ? CATEGORY_LABELS[book.category].ur
              : CATEGORY_LABELS[book.category].romanUr}
          </span>

          <span className="absolute top-3 right-3 px-2 py-0.5 rounded-full text-[10px] font-mono font-bold bg-black/60 text-white border border-white/15">
            {book.volumes.length} PDF{book.volumes.length > 1 ? 's' : ''}
          </span>
        </div>

        {/* Metadata */}
        <div className="p-4 sm:p-5 space-y-2">
          <h2
            className={`text-base font-bold text-text-light dark:text-text-dark leading-snug ${
              langMode === 'ur' ? 'font-urdu text-right' : ''
            }`}
            dir={langMode === 'ur' ? 'rtl' : 'ltr'}
          >
            {displayTitle}
          </h2>
          {langMode !== 'ur' && (
            <p className="font-urdu text-xs text-brand-green dark:text-emerald-400 text-right" dir="rtl">
              {book.titleUr}
            </p>
          )}
          <p className="text-[11px] font-semibold text-text-mutedLight dark:text-text-mutedDark">
            {book.author}
          </p>
          <p className="text-xs text-text-mutedLight dark:text-text-mutedDark leading-relaxed line-clamp-2">
            {book.description}
          </p>
        </div>
      </div>

      {/* Volume Selector & Read Online Action */}
      <div className="p-4 sm:p-5 pt-0 space-y-2.5">
        {book.volumes.length > 1 && (
          <div className="space-y-1.5">
            <label className="text-[11px] font-semibold text-text-mutedLight dark:text-text-mutedDark block">
              Select Volume / Jild / Language:
            </label>
            <select
              value={selectedVolIdx}
              onChange={(e) => setSelectedVolIdx(Number(e.target.value))}
              aria-label={`Select volume for ${book.titleEn}`}
              className="w-full px-3 py-2 rounded-xl border border-border-light dark:border-border-dark bg-black/5 dark:bg-white/5 text-xs font-semibold text-text-light dark:text-text-dark focus:outline-none focus:border-brand-green"
            >
              {book.volumes.map((v, idx) => (
                <option key={v.pdfUrl} value={idx} className="bg-surface-light dark:bg-surface-dark">
                  {v.label} {v.lang ? `(${v.lang})` : ''}
                </option>
              ))}
            </select>
          </div>
        )}

        <div className="flex items-center gap-2">
          <a
            href={selectedVol.pdfUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-brand-green hover:bg-brand-greenHover text-white text-xs font-bold shadow-xs transition-all"
          >
            <FileText className="w-3.5 h-3.5" />
            <span>
              {langMode === 'ur' ? 'آن لائن پڑھیں (PDF)' : 'Read Online (PDF)'}
            </span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>

          {book.volumes.length > 1 && (
            <button
              type="button"
              onClick={() => setShowAllVols((s) => !s)}
              className="inline-flex items-center gap-1 px-3 py-2.5 rounded-xl border border-border-light dark:border-border-dark text-xs font-semibold text-text-mutedLight dark:text-text-mutedDark hover:border-brand-green hover:text-brand-green transition-all"
              title="Show all volume links"
            >
              <span>All</span>
              {showAllVols ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
            </button>
          )}
        </div>

        {showAllVols && book.volumes.length > 1 && (
          <div className="pt-2 border-t border-border-light/60 dark:border-border-dark/60 max-h-44 overflow-y-auto space-y-1">
            {book.volumes.map((v) => (
              <a
                key={v.pdfUrl}
                href={v.pdfUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between gap-2 px-2.5 py-1.5 rounded-lg hover:bg-brand-green/10 text-xs text-text-light dark:text-text-dark transition-colors"
              >
                <span className="truncate font-medium">
                  {v.label} {v.lang ? `(${v.lang})` : ''}
                </span>
                <ExternalLink className="w-3 h-3 text-brand-green shrink-0" />
              </a>
            ))}
          </div>
        )}
      </div>
    </article>
  );
};

export const Books: React.FC = () => {
  const allBooks = booksData as BookEntry[];
  const [selectedCategory, setSelectedCategory] = useState<BookCategory | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [langMode, setLangMode] = useState<'roman' | 'ur' | 'en'>('roman');

  const totalPdfs = useMemo(
    () => allBooks.reduce((sum, b) => sum + b.volumes.length, 0),
    [allBooks]
  );

  const filteredBooks = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return allBooks.filter((b) => {
      if (selectedCategory !== 'all' && b.category !== selectedCategory) return false;
      if (!q) return true;
      const hay = [
        b.titleEn,
        b.titleUr,
        b.titleRomanUr,
        b.author,
        b.description,
        ...b.volumes.map((v) => v.label),
      ]
        .join(' ')
        .toLowerCase();
      return hay.includes(q);
    });
  }, [allBooks, selectedCategory, searchQuery]);

  const categories: Array<BookCategory | 'all'> = [
    'all',
    'tafseer',
    'hadith',
    'classical-hadith',
    'sunnah',
    'islamic',
  ];

  return (
    <div className="max-w-6xl mx-auto space-y-6 sm:space-y-8 animate-in fade-in duration-200">
      <PageHeroBanner
        title="Islamic Books Library"
        urduTitle="اسلامی کتب خانہ — تفاسیر، صحاحِ ستہ اور کتبِ حدیث"
        subtitle={`Quran, Tafseer, Sihah Sittah aur classical Hadith ki ${allBooks.length} mustanad books (${totalPdfs} PDFs) baghair download kiye online parhein.`}
        badge={`${allBooks.length} Books • ${totalPdfs} PDFs`}
        imageSrc="/images/topics/seeking-knowledge-talab-al-ilm.png"
      />

      {/* Search & Language Switcher */}
      <div className="space-y-3">
        <div className="flex flex-col sm:flex-row sm:items-center gap-3">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-text-mutedLight dark:text-text-mutedDark absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search books (e.g. Bukhari, Ibn Kaseer, Tafheem, Muslim, Muwatta)..."
              aria-label="Search Islamic Books"
              className="w-full pl-10 pr-4 py-2.5 rounded-2xl border border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark text-xs sm:text-sm text-text-light dark:text-text-dark focus:outline-none focus:border-brand-green"
            />
          </div>

          <div className="inline-flex items-center gap-1 rounded-full border border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark p-1 shadow-xs self-start sm:self-auto shrink-0">
            <span className="pl-2 pr-1 text-text-mutedLight dark:text-text-mutedDark flex items-center">
              <Globe className="w-3.5 h-3.5" />
            </span>
            {(['roman', 'ur', 'en'] as const).map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => setLangMode(m)}
                className={`h-7 px-3 rounded-full text-xs font-bold transition-all ${
                  langMode === m
                    ? 'bg-brand-green text-white shadow-xs'
                    : 'text-text-mutedLight dark:text-text-mutedDark hover:text-text-light dark:hover:text-text-dark'
                }`}
              >
                {m === 'roman' ? 'Roman Urdu' : m === 'ur' ? 'اردو' : 'English'}
              </button>
            ))}
          </div>
        </div>

        {/* Category Chips */}
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => {
            const count =
              cat === 'all' ? allBooks.length : allBooks.filter((b) => b.category === cat).length;
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold border transition-all ${
                  active
                    ? 'bg-brand-green text-white border-brand-green shadow-xs'
                    : 'bg-surface-light dark:bg-surface-dark border-border-light dark:border-border-dark text-text-mutedLight dark:text-text-mutedDark hover:border-brand-green/50'
                }`}
              >
                <span>
                  {langMode === 'ur'
                    ? CATEGORY_LABELS[cat].ur
                    : langMode === 'en'
                    ? CATEGORY_LABELS[cat].en
                    : CATEGORY_LABELS[cat].romanUr}
                </span>
                <span className="text-[10px] opacity-80">({count})</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Books Grid */}
      {filteredBooks.length === 0 ? (
        <div className="p-10 rounded-2xl border border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark text-center space-y-2">
          <Library className="w-8 h-8 text-text-mutedLight dark:text-text-mutedDark mx-auto" />
          <p className="text-sm font-semibold text-text-light dark:text-text-dark">
            Koi book nahi mili — doosra keyword try karein.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {filteredBooks.map((book) => (
            <BookCard key={book.id} book={book} langMode={langMode} />
          ))}
        </div>
      )}

      {/* Source Attribution */}
      <div className="p-4 rounded-2xl border border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark text-center text-xs text-text-mutedLight dark:text-text-mutedDark">
        <span>
          PDF books open directly in your browser from the public Islamic archive at{' '}
          <a
            href="https://ahlesunnatpak.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-brand-green dark:text-emerald-400 font-semibold hover:underline"
          >
            ahlesunnatpak.com
          </a>{' '}
          without taking up offline app storage.
        </span>
      </div>
    </div>
  );
};
