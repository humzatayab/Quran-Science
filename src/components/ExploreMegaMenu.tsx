import React from 'react';
import { Link } from 'react-router-dom';
import {
  Compass,
  Map,
  BookOpen,
  Sparkles,
  Bookmark,
  HeartHandshake,
  GraduationCap,
  Scale,
  ArrowRight,
  ShieldCheck,
  Instagram,
  Zap,
  Library,
} from 'lucide-react';
import { APP_CONFIG } from '../config';
import { getAllTopics, getLearningPaths } from '../lib/dataLoader';
import { IKHTILAF_TOPICS } from '../data/ikhtilafTopics';

interface ExploreMegaMenuProps {
  isOpen: boolean;
  onClose: () => void;
  onMouseEnter?: () => void;
  onMouseLeave?: () => void;
}

export const ExploreMegaMenu: React.FC<ExploreMegaMenuProps> = ({
  isOpen,
  onClose,
  onMouseEnter,
  onMouseLeave,
}) => {
  if (!isOpen) return null;

  const topicsCount = getAllTopics().length;
  const pathsCount = getLearningPaths().length;

  return (
    <>
      {/* Backdrop overlay for focus and contrast */}
      <div
        className="fixed inset-0 top-16 bg-black/40 dark:bg-black/60 backdrop-blur-xs z-40 animate-in fade-in duration-150"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Full-width Mega Menu Container */}
      <div
        className="absolute top-full left-0 right-0 w-full pt-2 z-50 animate-in fade-in-50 slide-in-from-top-2 duration-200 pointer-events-auto"
        onMouseEnter={onMouseEnter}
        onMouseLeave={onMouseLeave}
      >
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl border border-border-light dark:border-border-dark sepia:border-border-sepia bg-surface-light dark:bg-surface-dark sepia:bg-surface-sepia shadow-2xl p-6 sm:p-8 space-y-6 overflow-hidden ring-1 ring-black/5 dark:ring-white/10">
          
          {/* Top Header Strip inside Mega Menu */}
          <div className="flex items-center justify-between pb-4 border-b border-border-light dark:border-border-dark flex-wrap gap-2">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-xl bg-brand-green/10 dark:bg-brand-green/20 text-brand-green dark:text-emerald-400 flex items-center justify-center">
                <Compass className="w-4 h-4" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-text-light dark:text-text-dark flex items-center gap-2">
                  <span>Explore Aafaq Knowledge Network</span>
                  <span className="font-urdu text-sm font-bold text-brand-green dark:text-emerald-400" dir="rtl">
                    اشاریہ و علمی ذخائر
                  </span>
                </h3>
                <p className="text-[11px] text-text-mutedLight dark:text-text-mutedDark">
                  Comprehensive offline-first mapping of Quranic wisdom, authentic Hadith &amp; empirical science
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 text-xs font-semibold text-text-mutedLight dark:text-text-mutedDark">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
              <span>100% Offline Database</span>
            </div>
          </div>

          {/* 3 Main Curated Columns */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            
            {/* Column 1: Empirical Science & Research */}
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-brand-green dark:text-emerald-400 pb-1 border-b border-brand-green/15 dark:border-emerald-500/20">
                <Compass className="w-4 h-4" />
                <span>Science &amp; Research (علم و تحقیق)</span>
              </div>

              <div className="space-y-1.5">
                <Link
                  to="/topics"
                  onClick={onClose}
                  className="group flex items-start gap-3 p-3 rounded-2xl hover:bg-black/5 dark:hover:bg-white/5 transition-all border border-transparent hover:border-border-light dark:border-border-dark"
                >
                  <div className="w-9 h-9 rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                    <Compass className="w-4 h-4" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-1">
                      <span className="text-xs font-bold text-text-light dark:text-text-dark group-hover:text-brand-green dark:group-hover:text-emerald-400 transition-colors">
                        Knowledge Topics Catalog
                      </span>
                      <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-full bg-brand-green/10 text-brand-green dark:text-emerald-400">
                        {topicsCount} Topics
                      </span>
                    </div>
                    <p className="text-[11px] text-text-mutedLight dark:text-text-mutedDark line-clamp-2 mt-0.5">
                      Peer-reviewed empirical studies mapped to verified Tanzil Quran ayat and authentic Hadith.
                    </p>
                  </div>
                </Link>

                <Link
                  to="/paths"
                  onClick={onClose}
                  className="group flex items-start gap-3 p-3 rounded-2xl hover:bg-black/5 dark:hover:bg-white/5 transition-all border border-transparent hover:border-border-light dark:hover:border-border-dark"
                >
                  <div className="w-9 h-9 rounded-xl bg-blue-500/10 text-blue-600 dark:text-blue-400 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                    <Map className="w-4 h-4" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-1">
                      <span className="text-xs font-bold text-text-light dark:text-text-dark group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                        Curated Learning Paths
                      </span>
                      <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-full bg-blue-500/10 text-blue-600 dark:text-blue-400">
                        {pathsCount} Paths
                      </span>
                    </div>
                    <p className="text-[11px] text-text-mutedLight dark:text-text-mutedDark line-clamp-2 mt-0.5">
                      Step-by-step journeys: Cosmos &amp; Astrophysics, Human Body, Earth &amp; Creation.
                    </p>
                  </div>
                </Link>

                <Link
                  to="/ikhtilaf"
                  onClick={onClose}
                  className="group flex items-start gap-3 p-3 rounded-2xl hover:bg-black/5 dark:hover:bg-white/5 transition-all border border-transparent hover:border-border-light dark:hover:border-border-dark"
                >
                  <div className="w-9 h-9 rounded-xl bg-amber-500/10 text-amber-600 dark:text-amber-400 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                    <Scale className="w-4 h-4" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-1">
                      <span className="text-xs font-bold text-text-light dark:text-text-dark group-hover:text-amber-600 dark:group-hover:text-amber-400 transition-colors">
                        Ikhtilafi Masail &amp; Tahqeeq
                      </span>
                      <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-full bg-amber-500/10 text-amber-700 dark:text-amber-300">
                        {IKHTILAF_TOPICS.length} Topics
                      </span>
                    </div>
                    <p className="text-[11px] text-text-mutedLight dark:text-text-mutedDark line-clamp-2 mt-0.5">
                      Step-by-step scholarly analysis of juristic differences (Rafa-ul-Yadain, Ameen, Witr &amp; more).
                    </p>
                  </div>
                </Link>
              </div>
            </div>

            {/* Column 2: Scripture & Revelation */}
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-brand-gold pb-1 border-b border-brand-gold/20">
                <BookOpen className="w-4 h-4" />
                <span>Scripture &amp; Revelation (قرآن و سنّت)</span>
              </div>

              <div className="space-y-1.5">
                <Link
                  to="/quran"
                  onClick={onClose}
                  className="group flex items-start gap-3 p-3 rounded-2xl hover:bg-black/5 dark:hover:bg-white/5 transition-all border border-transparent hover:border-border-light dark:hover:border-border-dark"
                >
                  <div className="w-9 h-9 rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                    <BookOpen className="w-4 h-4" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-1">
                      <span className="text-xs font-bold text-text-light dark:text-text-dark group-hover:text-brand-gold transition-colors">
                        The Noble Quran Browser
                      </span>
                      <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-full bg-brand-gold/15 text-amber-800 dark:text-amber-300">
                        114 Surahs
                      </span>
                    </div>
                    <p className="text-[11px] text-text-mutedLight dark:text-text-mutedDark line-clamp-2 mt-0.5">
                      Verified King Fahd Uthmani script, translations &amp; cross-referenced study badges.
                    </p>
                  </div>
                </Link>

                <Link
                  to="/books"
                  onClick={onClose}
                  className="group flex items-start gap-3 p-3 rounded-2xl hover:bg-black/5 dark:hover:bg-white/5 transition-all border border-transparent hover:border-border-light dark:hover:border-border-dark"
                >
                  <div className="w-9 h-9 rounded-xl bg-rose-500/10 text-rose-600 dark:text-rose-400 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                    <Library className="w-4 h-4" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-1">
                      <span className="text-xs font-bold text-text-light dark:text-text-dark group-hover:text-rose-600 dark:group-hover:text-rose-400 transition-colors">
                        Islamic Books Library
                      </span>
                      <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-full bg-rose-500/10 text-rose-600 dark:text-rose-400">
                        34 Books
                      </span>
                    </div>
                    <p className="text-[11px] text-text-mutedLight dark:text-text-mutedDark line-clamp-2 mt-0.5">
                      Tafseer, Sihah Sittah &amp; classical Hadith PDFs — read online anytime.
                    </p>
                  </div>
                </Link>

                <Link
                  to="/explore"
                  onClick={onClose}
                  className="group flex items-start gap-3 p-3 rounded-2xl hover:bg-black/5 dark:hover:bg-white/5 transition-all border border-transparent hover:border-border-light dark:hover:border-border-dark"
                >
                  <div className="w-9 h-9 rounded-xl bg-purple-500/10 text-purple-600 dark:text-purple-400 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                    <Sparkles className="w-4 h-4" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-1">
                      <span className="text-xs font-bold text-text-light dark:text-text-dark group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors">
                        Surah Badges &amp; Annotations
                      </span>
                      <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-full bg-purple-500/10 text-purple-600 dark:text-purple-400">
                        180+ Entries
                      </span>
                    </div>
                    <p className="text-[11px] text-text-mutedLight dark:text-text-mutedDark line-clamp-2 mt-0.5">
                      Stories, prophets, duas, sajdah ayat, legal rulings &amp; signs of nature.
                    </p>
                  </div>
                </Link>
              </div>
            </div>

            {/* Column 3: Personal Study & Display Tools */}
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-text-light dark:text-text-dark pb-1 border-b border-border-light dark:border-border-dark">
                <Zap className="w-4 h-4 text-brand-gold" />
                <span>Personal Study &amp; Tools (اوزار)</span>
              </div>

              <div className="space-y-1.5">
                <Link
                  to="/bookmarks"
                  onClick={onClose}
                  className="group flex items-start gap-3 p-3 rounded-2xl hover:bg-black/5 dark:hover:bg-white/5 transition-all border border-transparent hover:border-border-light dark:hover:border-border-dark"
                >
                  <div className="w-9 h-9 rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                    <Bookmark className="w-4 h-4" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <span className="text-xs font-bold text-text-light dark:text-text-dark group-hover:text-brand-green dark:group-hover:text-emerald-400 transition-colors">
                      Saved Bookmarks, Ayat &amp; Duas
                    </span>
                    <p className="text-[11px] text-text-mutedLight dark:text-text-mutedDark line-clamp-2 mt-0.5">
                      Your personal repository of saved verses, authentic duas, and notes for offline reference.
                    </p>
                  </div>
                </Link>

                <Link
                  to="/duas"
                  onClick={onClose}
                  className="group flex items-start gap-3 p-3 rounded-2xl hover:bg-black/5 dark:hover:bg-white/5 transition-all border border-transparent hover:border-border-light dark:hover:border-border-dark"
                >
                  <div className="w-9 h-9 rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                    <HeartHandshake className="w-4 h-4" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-1">
                      <span className="text-xs font-bold text-text-light dark:text-text-dark group-hover:text-brand-green dark:group-hover:text-emerald-400 transition-colors">
                        Authentic Islamic Duas
                      </span>
                      <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
                        54 Duas
                      </span>
                    </div>
                    <p className="text-[11px] text-text-mutedLight dark:text-text-mutedDark line-clamp-2 mt-0.5">
                      Masnoon &amp; Quranic prayers with Roman Urdu, Arabic, Hadith citations &amp; benefits.
                    </p>
                  </div>
                </Link>

                <Link
                  to="/roadmap"
                  onClick={onClose}
                  className="group flex items-start gap-3 p-3 rounded-2xl hover:bg-black/5 dark:hover:bg-white/5 transition-all border border-transparent hover:border-border-light dark:hover:border-border-dark"
                >
                  <div className="w-9 h-9 rounded-xl bg-brand-green/10 text-brand-green dark:text-emerald-400 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                    <GraduationCap className="w-4 h-4" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-1">
                      <span className="text-xs font-bold text-text-light dark:text-text-dark group-hover:text-brand-green dark:group-hover:text-emerald-400 transition-colors">
                        Deen Roadmap &amp; Vision
                      </span>
                      <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-full bg-brand-green/10 text-brand-green dark:text-emerald-400">
                        5 Stages
                      </span>
                    </div>
                    <p className="text-[11px] text-text-mutedLight dark:text-text-mutedDark line-clamp-2 mt-0.5">
                      Step-by-step guide to learning Deen on Aafaq, plus our Mission &amp; Vision.
                    </p>
                  </div>
                </Link>
              </div>
            </div>

          </div>

          {/* Bottom Banner inside Mega Menu */}
          <div className="pt-4 border-t border-border-light dark:border-border-dark flex items-center justify-between flex-wrap gap-4 text-xs text-text-mutedLight dark:text-text-mutedDark bg-surfaceElevated-light/50 dark:bg-surfaceElevated-dark/50 -mx-6 sm:-mx-8 -mb-6 sm:-mb-8 p-4 sm:px-8">
            <div className="flex items-center gap-2 flex-wrap">
              <ShieldCheck className="w-4 h-4 text-brand-gold" />
              <span className="font-semibold text-text-light dark:text-text-dark">
                Verified Tanzil.net Scripture
              </span>
              <span>•</span>
              <span>Zero CDNs • Zero Tracking • 100% Offline-First</span>
            </div>

            <div className="flex items-center gap-3">
              <a
                href={APP_CONFIG.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-text-light dark:text-text-dark hover:text-[#E1306C] transition-colors font-semibold"
              >
                <Instagram className="w-3.5 h-3.5 text-[#E1306C]" />
                <span>@aafaq.app</span>
              </a>
              <span>•</span>
              <Link
                to="/about"
                onClick={onClose}
                className="hover:text-brand-green dark:hover:text-emerald-400 hover:underline flex items-center gap-1 font-semibold"
              >
                <span>About Aafaq</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

        </div>
      </div>
    </div>
  </>
);
};
