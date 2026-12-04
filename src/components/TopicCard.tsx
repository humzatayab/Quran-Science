import React, { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, Calendar, ArrowRight, Play, Pause, Headphones } from 'lucide-react';
import { ResolvedTopic } from '../types';
import { StatusBadge } from './StatusBadge';
import { CardStatusBadges } from './CardStatusBadges';
import { useSettings } from '../hooks/useSettings';
import { TOPIC_AUDIO_MAP } from './TopicAudioPlayer';

const formatMiniTime = (sec: number): string => {
  if (!sec || isNaN(sec)) return '0:00';
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${m}:${s.toString().padStart(2, '0')}`;
};

interface TopicCardProps {
  topic: ResolvedTopic;
}

export const TopicCard: React.FC<TopicCardProps> = ({ topic }) => {
  const { language } = useSettings();
  const primaryDiscovery = topic.discovery?.[0];
  const ayahCount = topic.ayat?.length || 0;
  const hadithCount = topic.hadith?.length || 0;

  const audioRel = TOPIC_AUDIO_MAP[topic.id] || TOPIC_AUDIO_MAP[topic.slug];
  const audioSrc = audioRel
    ? `${(import.meta.env.BASE_URL || '/').replace(/\/?$/, '/')}${audioRel}`
    : null;

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);

  useEffect(() => {
    const onOtherPlay = (e: Event) => {
      const custom = e as CustomEvent<{ id: string }>;
      if (custom.detail?.id !== `card-${topic.id}` && audioRef.current && !audioRef.current.paused) {
        audioRef.current.pause();
        setIsPlaying(false);
      }
    };
    window.addEventListener('aafaq-audio-play', onOtherPlay);
    return () => window.removeEventListener('aafaq-audio-play', onOtherPlay);
  }, [topic.id]);

  const handleToggleAudio = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (!audioRef.current || !audioSrc) return;
    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      window.dispatchEvent(new CustomEvent('aafaq-audio-play', { detail: { id: `card-${topic.id}` } }));
      audioRef.current
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => setIsPlaying(false));
    }
  };

  const progressPct = duration > 0 ? Math.min(100, (currentTime / duration) * 100) : 0;

  const readTopicLabel =
    language === 'ur'
      ? 'مطالعہ کریں'
      : language === 'ar'
      ? 'قراءة البحث'
      : 'Read Study';

  return (
    <Link
      to={`/topics/${topic.slug}`}
      className="relative overflow-hidden rounded-3xl border border-border-light dark:border-border-dark bg-gradient-to-b from-surface-light to-surfaceElevated-light dark:from-surface-dark dark:to-surfaceElevated-dark hover:border-brand-green/60 dark:hover:border-emerald-400/60 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group flex flex-col justify-between"
    >
      {/* Topic Atmospheric Artwork Thumbnail */}
      <div className="relative h-40 sm:h-44 w-full overflow-hidden bg-[#09120F]">
        <CardStatusBadges type="topic" slug={topic.slug} />
        <img
          src={`/images/topics/${topic.slug}.png`}
          alt={topic.title.en}
          loading="lazy"
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent" />
        <div className="absolute bottom-2.5 left-3.5 right-3.5 flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1 text-[10px] uppercase font-bold tracking-wider px-2.5 py-1 rounded-lg bg-black/55 backdrop-blur-md text-emerald-300 border border-emerald-400/30">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
            <span>{topic.category.replace('-', ' ')}</span>
          </span>
          <span
            className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full capitalize border backdrop-blur-md ${
              topic.interpretationStrength === 'explicit'
                ? 'bg-emerald-950/75 text-emerald-300 border-emerald-400/30'
                : 'bg-amber-950/75 text-amber-300 border-amber-400/30'
            }`}
          >
            {topic.interpretationStrength}
          </span>
        </div>
      </div>

      <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between">
      <div className="space-y-3 z-10">
        {/* Status Badge */}
        {topic.scienceStatus && (
          <div className="flex items-center justify-between gap-2 flex-wrap">
            <StatusBadge status={topic.scienceStatus} showTooltip={false} />
          </div>
        )}

        {/* Titles */}
        <div className="space-y-1.5">
          <h2 className="text-base sm:text-lg font-bold text-text-light dark:text-text-dark group-hover:text-brand-green dark:group-hover:text-emerald-400 transition-colors leading-snug">
            {topic.title.en}
          </h2>
          <p className="font-urdu text-sm sm:text-base text-brand-green dark:text-emerald-400 font-medium leading-[2.4]" dir="rtl">
            {topic.title.ur}
          </p>
          {topic.title.ar && (
            <div className="pt-0.5 flex items-center" dir="rtl">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-lg bg-black/5 dark:bg-white/5 text-xs font-arabic font-medium text-text-mutedLight dark:text-text-mutedDark">
                <span>{topic.title.ar}</span>
              </span>
            </div>
          )}
        </div>

        {/* Summary */}
        <p className="text-xs sm:text-sm text-text-mutedLight dark:text-text-mutedDark line-clamp-2 leading-relaxed">
          {topic.summary.en}
        </p>
      </div>

      {/* Bottom Aligned Group: Mini Audio Player + Footer Info */}
      <div className="mt-auto pt-4 space-y-3.5 z-10">
        {/* Inline Mini Audio Story Player */}
        {audioSrc && (
          <div
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
            }}
            className="rounded-2xl border border-brand-green/25 dark:border-emerald-500/25 bg-surfaceElevated-light/85 dark:bg-[#0B1511]/90 px-3 py-2 flex items-center gap-2.5"
          >
            <audio
              ref={audioRef}
              src={audioSrc}
              preload="none"
              onTimeUpdate={() => {
                if (audioRef.current) setCurrentTime(audioRef.current.currentTime);
              }}
              onLoadedMetadata={() => {
                if (audioRef.current) setDuration(audioRef.current.duration);
              }}
              onEnded={() => {
                setIsPlaying(false);
                setCurrentTime(0);
              }}
            />

            <button
              type="button"
              onClick={handleToggleAudio}
              aria-label={isPlaying ? 'Pause audio story' : 'Play audio story'}
              className="w-8 h-8 rounded-full bg-gradient-to-br from-emerald-500 to-brand-green text-white flex items-center justify-center shrink-0 shadow-sm hover:scale-105 active:scale-95 transition-transform"
            >
              {isPlaying ? (
                <Pause className="w-3.5 h-3.5 fill-current" />
              ) : (
                <Play className="w-3.5 h-3.5 fill-current ml-0.5" />
              )}
            </button>

            <div className="flex-1 min-w-0 space-y-1">
              <div className="flex items-center justify-between gap-2 text-[10px]">
                <span className="inline-flex items-center gap-1 font-bold text-brand-green dark:text-emerald-400 truncate">
                  <Headphones className="w-3 h-3 shrink-0" />
                  <span>{isPlaying ? 'Playing Story...' : 'Listen Urdu Audio'}</span>
                </span>
                <span className="font-mono text-text-mutedLight dark:text-text-mutedDark shrink-0">
                  {duration > 0 ? `${formatMiniTime(currentTime)} / ${formatMiniTime(duration)}` : 'کہانی سنیں'}
                </span>
              </div>
              <div className="h-1.5 w-full rounded-full bg-black/10 dark:bg-white/10 overflow-hidden">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-emerald-400 to-amber-400 transition-all duration-150"
                  style={{ width: `${progressPct}%` }}
                />
              </div>
            </div>
          </div>
        )}

        {/* Footer Info */}
        <div className="pt-3.5 border-t border-border-light dark:border-border-dark flex items-center justify-between gap-2 text-xs">
        <div className="flex items-center gap-2 text-brand-gold font-medium truncate">
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-md bg-brand-gold/10 text-brand-gold border border-brand-gold/20 font-mono text-[11px] font-bold">
            <BookOpen className="w-3.5 h-3.5" />
            {ayahCount > 0 ? (
              <span>{ayahCount} {ayahCount === 1 ? 'Ayah' : 'Ayat'}</span>
            ) : hadithCount > 0 ? (
              <span>{hadithCount} {hadithCount === 1 ? 'Hadith' : 'Ahadith'}</span>
            ) : (
              <span>Verified</span>
            )}
          </span>
          {primaryDiscovery && (
            <span className="hidden sm:inline-flex items-center gap-1 text-text-mutedLight dark:text-text-mutedDark font-sans text-[11px]">
              • <Calendar className="w-3 h-3 opacity-60" />
              <span>{primaryDiscovery.year} Discovery</span>
            </span>
          )}
        </div>

        <span className="inline-flex items-center gap-1.5 text-xs font-bold text-brand-green dark:text-emerald-400 group-hover:translate-x-0.5 transition-transform">
          <span>{readTopicLabel}</span>
          <div className="w-6 h-6 rounded-full bg-brand-green/10 dark:bg-brand-green/20 flex items-center justify-center text-brand-green dark:text-emerald-400 group-hover:bg-brand-green group-hover:text-white transition-colors">
            <ArrowRight className="w-3.5 h-3.5" />
          </div>
        </span>
        </div>
      </div>
      </div>
    </Link>
  );
};
