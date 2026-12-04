import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Search,
  Clock,
  ListOrdered,
  ArrowRight,
  Globe,
  BookOpenCheck,
} from 'lucide-react';
import { PageHeroBanner } from '../components/PageHeroBanner';
import { getVisibleGuidesIndex } from '../lib/guideLoader';
import { GuideType } from '../types';

const TYPE_LABELS: Record<GuideType | 'all', { en: string; ur: string; romanUr: string }> = {
  all: { en: 'All Guides', ur: 'تمام گائیڈز', romanUr: 'Sab Guides' },
  purification: { en: 'Purification', ur: 'طہارت و وضو', romanUr: 'Wudu & Taharat' },
  salah: { en: 'Salah', ur: 'نماز', romanUr: 'Namaz (Salah)' },
  janazah: { en: 'Janazah', ur: 'نمازِ جنازہ', romanUr: 'Namaz-e-Janazah' },
  nikah: { en: 'Nikah', ur: 'نکاح', romanUr: 'Nikah' },
  fasting: { en: 'Fasting', ur: 'روزہ', romanUr: 'Roza' },
  'hajj-umrah': { en: 'Hajj & Umrah', ur: 'حج و عمرہ', romanUr: 'Hajj & Umrah' },
  zakat: { en: 'Zakat', ur: 'زکوٰۃ', romanUr: 'Zakat' },
  'family-life': { en: 'Family Life', ur: 'خاندانی زندگی', romanUr: 'Khandani Zindagi' },
  other: { en: 'Other', ur: 'دیگر', romanUr: 'Deegar' },
};

export const Guides: React.FC = () => {
  const allGuides = useMemo(() => getVisibleGuidesIndex(), []);
  const [selectedType, setSelectedType] = useState<GuideType | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [langMode, setLangMode] = useState<'roman' | 'ur' | 'en'>('roman');

  const availableTypes = useMemo(() => {
    const set = new Set<GuideType>();
    allGuides.forEach((g) => set.add(g.type));
    return ['all' as const, ...Array.from(set)];
  }, [allGuides]);

  const filteredGuides = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return allGuides.filter((g) => {
      if (selectedType !== 'all' && g.type !== selectedType) return false;
      if (!q) return true;
      const hay = `${g.title.en} ${g.title.ur} ${g.title.romanUr || ''} ${g.title.ar} ${g.summary.en} ${g.summary.ur} ${g.summary.romanUr || ''} ${(g.stepTitlesEn || []).join(' ')}`.toLowerCase();
      return hay.includes(q);
    });
  }, [allGuides, selectedType, searchQuery]);

  return (
    <div className="max-w-4xl mx-auto space-y-6 sm:space-y-8 animate-in fade-in duration-200">
      <PageHeroBanner
        title="Sunnat Guide"
        urduTitle="سنت گائیڈ — عبادات اور شرعی طریقے مرحلہ وار"
        subtitle="Quran aur Sahih Hadith ki roshni mein Wudu, Namaz, Janazah aur Nikah ka asaan marhala-war tariqa."
        badge="Step-by-Step Worship Guides"
        imageSrc="/images/topics/seeking-knowledge-talab-al-ilm.png"
      />

      {/* Search, Type Filter & Language Switcher */}
      <div className="space-y-3">
        <div className="flex flex-col sm:flex-row sm:items-center gap-3">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-text-mutedLight dark:text-text-mutedDark absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search guides (e.g. Wudu, Namaz, Janazah, Nikah)..."
              aria-label="Search Sunnat Guides"
              className="w-full pl-10 pr-4 py-2.5 rounded-2xl border border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark text-xs sm:text-sm text-text-light dark:text-text-dark focus:outline-none focus:border-brand-green"
            />
          </div>

          {/* Language Switcher (Default: Roman Urdu) */}
          <div className="inline-flex items-center gap-1 rounded-full border border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark p-1 shadow-xs self-start sm:self-auto shrink-0">
            <span className="pl-2 pr-1 text-text-mutedLight dark:text-text-mutedDark flex items-center">
              <Globe className="w-3.5 h-3.5" />
            </span>
            {(
              [
                { id: 'roman', label: 'Roman Urdu' },
                { id: 'ur', label: 'اردو' },
                { id: 'en', label: 'English' },
              ] as const
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setLangMode(opt.id)}
                className={`px-3 py-1.5 rounded-full text-xs font-bold transition-all ${
                  langMode === opt.id
                    ? 'bg-brand-green text-white shadow-xs'
                    : 'text-text-mutedLight dark:text-text-mutedDark hover:text-text-light dark:hover:text-text-dark'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        {availableTypes.length > 1 && (
          <div className="flex items-center gap-2 flex-wrap">
            {availableTypes.map((tp) => {
              const active = selectedType === tp;
              const label = TYPE_LABELS[tp] || TYPE_LABELS.other;
              return (
                <button
                  key={tp}
                  type="button"
                  onClick={() => setSelectedType(tp)}
                  className={`px-3 py-1.5 rounded-full text-xs font-bold border transition-all ${
                    active
                      ? 'bg-brand-green text-white border-brand-green shadow-xs'
                      : 'border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark text-text-mutedLight dark:text-text-mutedDark hover:border-brand-green/50'
                  }`}
                >
                  {langMode === 'ur' ? label.ur : langMode === 'en' ? label.en : label.romanUr}
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* Vertical List of Guide Cards (One Language at a Time) */}
      {filteredGuides.length > 0 ? (
        <div className="space-y-4">
          {filteredGuides.map((guide) => {
            const typeInfo = TYPE_LABELS[guide.type] || TYPE_LABELS.other;
            const displayTitle =
              langMode === 'ur'
                ? guide.title.ur
                : langMode === 'en'
                ? guide.title.en
                : guide.title.romanUr || guide.title.en;
            const displaySummary =
              langMode === 'ur'
                ? guide.summary.ur
                : langMode === 'en'
                ? guide.summary.en
                : guide.summary.romanUr || guide.summary.en;

            return (
              <div
                key={guide.slug}
                className="p-5 sm:p-6 rounded-3xl border border-border-light dark:border-border-dark bg-gradient-to-b from-surface-light to-surfaceElevated-light dark:from-surface-dark dark:to-surfaceElevated-dark hover:border-brand-green/50 shadow-sm hover:shadow-md transition-all space-y-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold border bg-brand-green/10 text-brand-green dark:text-emerald-400 border-brand-green/30">
                    <BookOpenCheck className="w-3.5 h-3.5" />
                    <span>
                      {langMode === 'ur' ? typeInfo.ur : langMode === 'en' ? typeInfo.en : typeInfo.romanUr}
                    </span>
                  </span>

                  <div className="flex items-center gap-3 text-xs text-text-mutedLight dark:text-text-mutedDark font-semibold">
                    <span className="inline-flex items-center gap-1">
                      <ListOrdered className="w-3.5 h-3.5 text-brand-gold" />
                      <span>{guide.stepCount} Steps</span>
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-brand-green dark:text-emerald-400" />
                      <span>~{guide.estimatedMinutes} min</span>
                    </span>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                  <div className="space-y-1.5 min-w-0 flex-1" dir={langMode === 'ur' ? 'rtl' : 'ltr'}>
                    <h2
                      className={`text-lg sm:text-xl font-extrabold text-text-light dark:text-text-dark ${
                        langMode === 'ur' ? 'font-urdu leading-[2.5]' : ''
                      }`}
                    >
                      {displayTitle}
                    </h2>
                    <p
                      className={`text-xs sm:text-sm text-text-mutedLight dark:text-text-mutedDark leading-relaxed ${
                        langMode === 'ur' ? 'font-urdu leading-[2.5]' : ''
                      }`}
                    >
                      {displaySummary}
                    </p>
                  </div>

                  <Link
                    to={`/guides/${guide.slug}`}
                    className="inline-flex items-center justify-center gap-1.5 px-5 py-2.5 rounded-xl bg-brand-green text-white text-xs sm:text-sm font-bold hover:bg-brand-greenHover transition-all shrink-0 shadow-sm"
                  >
                    <span>{langMode === 'ur' ? 'شروع کریں' : langMode === 'en' ? 'Start' : 'Shuru Karein'}</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="p-8 sm:p-12 text-center rounded-2xl border border-dashed border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark space-y-3">
          <BookOpenCheck className="w-10 h-10 text-brand-green dark:text-emerald-400 mx-auto opacity-70" />
          <h3 className="text-base font-bold text-text-light dark:text-text-dark">
            No Sunnat Guides Found
          </h3>
          <p className="text-xs sm:text-sm text-text-mutedLight dark:text-text-mutedDark max-w-md mx-auto">
            No guides match your current search or filter.
          </p>
          {(searchQuery || selectedType !== 'all') && (
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setSelectedType('all');
              }}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-brand-green text-white text-xs font-bold"
            >
              Reset Filters
            </button>
          )}
        </div>
      )}
    </div>
  );
};
