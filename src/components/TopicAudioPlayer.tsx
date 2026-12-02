import React, { useState, useRef, useEffect, useMemo } from 'react';
import {
  Play,
  Pause,
  RotateCcw,
  RotateCw,
  Volume2,
  VolumeX,
  Headphones,
  FileText,
  Sparkles,
  ChevronDown,
  ChevronUp,
  Check,
  Copy,
} from 'lucide-react';
import audioScriptsData from '../data/topic-audio-scripts.json';

export const TOPIC_AUDIO_MAP: Record<string, string> = {
  'gravity-sky-without-pillars': 'audio/gravity-sky-without-pillars.mp3',
  'expanding-universe': 'audio/expanding-universe.mp3',
  'big-bang-smoke-separation': 'audio/big-bang-smoke-separation.mp3',
  'water-cycle': 'audio/water-cycle.wav',
  'mountains-as-stabilizers': 'audio/mountains-as-stabilizers.wav',
  'embryo-development-stages': 'audio/embryo-development-stages.wav',
  'iron-sent-down': 'audio/iron-sent-down.wav',
  'barrier-between-seas': 'audio/barrier-between-seas.wav',
  'orbits-sun-moon': 'audio/orbits-sun-moon.wav',
  'honey-bee-and-healing': 'audio/honey-bee-and-healing.wav',
  'deep-ocean-internal-waves': 'audio/deep-ocean-internal-waves.wav',
  'skin-pain-receptors': 'audio/skin-pain-receptors.wav',
  'prefrontal-cortex-lying': 'audio/prefrontal-cortex-lying.wav',
  'protected-atmosphere-ceiling': 'audio/protected-atmosphere-ceiling.wav',
  'pairs-in-all-creation': 'audio/pairs-in-all-creation.wav',
  'aquatic-origin-of-life': 'audio/aquatic-origin-of-life.wav',
  'plague-quarantine': 'audio/plague-quarantine.wav',
  'maarib-dam-saba': 'audio/maarib-dam-saba.wav',
  'roman-byzantine-victory': 'audio/roman-byzantine-victory.wav',
  'stars-celestial-navigation': 'audio/stars-celestial-navigation.wav',
  'plants-seeds-germination': 'audio/plants-seeds-germination.wav',
  'auditory-before-visual-development': 'audio/auditory-before-visual-development.wav',
  'sleep-rest-circadian': 'audio/sleep-rest-circadian.wav',
  'miswak-oral-hygiene': 'audio/miswak-oral-hygiene.wav',
  'lunar-calendar-twelve-months': 'audio/lunar-calendar-twelve-months.wav',
  'inheritance-mathematical-fractions': 'audio/inheritance-mathematical-fractions.wav',
  'ecological-balance-mizan': 'audio/ecological-balance-mizan.wav',
  'cumulonimbus-layers-clouds': 'audio/cumulonimbus-layers-clouds.wav',
  'sabr-patience-resilience': 'audio/sabr-patience-resilience.wav',
  'anger-management-islam': 'audio/anger-management-islam.wav',
  'shukr-gratitude-mental-peace': 'audio/shukr-gratitude-mental-peace.wav',
  'honesty-amanat-character': 'audio/honesty-amanat-character.wav',
  'guarding-tongue-avoiding-backbiting': 'audio/guarding-tongue-avoiding-backbiting.wav',
  'nikah-sakoon-mawaddah-rahmah': 'audio/nikah-sakoon-mawaddah-rahmah.wav',
  'mutual-rights-respect-spouses': 'audio/mutual-rights-respect-spouses.wav',
  'choosing-righteous-partner-nikah': 'audio/choosing-righteous-partner-nikah.wav',
  'raising-children-prophetic-tarbiyat': 'audio/raising-children-prophetic-tarbiyat.wav',
  'rights-of-parents-birr-walidayn': 'audio/rights-of-parents-birr-walidayn.wav',
  'power-of-niyyah-sincere-intention': 'audio/power-of-niyyah-sincere-intention.wav',
  'silah-rahmi-ties-of-kinship': 'audio/silah-rahmi-ties-of-kinship.wav',
  'helping-others-sadaqah-jariyah': 'audio/helping-others-sadaqah-jariyah.wav',
  'mercy-to-creation-rahmah': 'audio/mercy-to-creation-rahmah.wav',
  'moderation-balanced-worship': 'audio/moderation-balanced-worship.wav',
  'seeking-knowledge-talab-al-ilm': 'audio/seeking-knowledge-talab-al-ilm.wav',
  'value-of-time-barakah-fajr': 'audio/value-of-time-barakah-fajr.wav',
  'tabayyun-critical-thinking-verification': 'audio/tabayyun-critical-thinking-verification.wav',
  'itqan-excellence-halal-work-ethic': 'audio/itqan-excellence-halal-work-ethic.wav',
  'humility-adab-in-learning': 'audio/humility-adab-in-learning.wav',
};

interface TopicAudioPlayerProps {
  topicId: string;
  topicTitleEn?: string;
  topicTitleUr?: string;
}

const formatTime = (seconds: number): string => {
  if (isNaN(seconds) || seconds < 0) return '00:00';
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
};

export const TopicAudioPlayer: React.FC<TopicAudioPlayerProps> = ({
  topicId,
  topicTitleEn,
  topicTitleUr,
}) => {
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [currentTime, setCurrentTime] = useState<number>(0);
  const [duration, setDuration] = useState<number>(0);
  const [playbackRate, setPlaybackRate] = useState<number>(1);
  const [isMuted, setIsMuted] = useState<boolean>(false);
  const [showScript, setShowScript] = useState<boolean>(false);
  const [scriptLanguage, setScriptLanguage] = useState<'ur' | 'roman' | 'en'>('ur');
  const [copied, setCopied] = useState<boolean>(false);
  const [audioError, setAudioError] = useState<boolean>(false);

  // Lookup audio path
  const audioPath = useMemo(() => {
    const rel = TOPIC_AUDIO_MAP[topicId];
    if (!rel) return null;
    const base = import.meta.env.BASE_URL || '/';
    const cleanBase = base.endsWith('/') ? base : `${base}/`;
    return `${cleanBase}${rel}`;
  }, [topicId]);

  // Lookup topic script
  const scriptData = useMemo(() => {
    return audioScriptsData.topics.find((t) => t.id === topicId) || null;
  }, [topicId]);

  // Reset on topic change
  useEffect(() => {
    setIsPlaying(false);
    setCurrentTime(0);
    setDuration(0);
    setAudioError(false);
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
  }, [topicId]);

  const togglePlay = () => {
    if (!audioRef.current || !audioPath) return;

    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      window.dispatchEvent(new CustomEvent('aafaq-audio-play', { detail: { id: `detail-${topicId}` } }));
      audioRef.current
        .play()
        .then(() => {
          setIsPlaying(true);
          setAudioError(false);
        })
        .catch((err) => {
          console.warn('Audio playback failed:', err);
          setAudioError(true);
          setIsPlaying(false);
        });
    }
  };

  useEffect(() => {
    const onOtherPlay = (e: Event) => {
      const custom = e as CustomEvent<{ id: string }>;
      if (custom.detail?.id !== `detail-${topicId}` && audioRef.current && !audioRef.current.paused) {
        audioRef.current.pause();
        setIsPlaying(false);
      }
    };
    window.addEventListener('aafaq-audio-play', onOtherPlay);
    return () => window.removeEventListener('aafaq-audio-play', onOtherPlay);
  }, [topicId]);

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newTime = parseFloat(e.target.value);
    setCurrentTime(newTime);
    if (audioRef.current) {
      audioRef.current.currentTime = newTime;
    }
  };

  const handleRewind10 = () => {
    if (!audioRef.current) return;
    const newTime = Math.max(0, audioRef.current.currentTime - 10);
    audioRef.current.currentTime = newTime;
    setCurrentTime(newTime);
  };

  const handleForward10 = () => {
    if (!audioRef.current) return;
    const newTime = Math.min(duration || 9999, audioRef.current.currentTime + 10);
    audioRef.current.currentTime = newTime;
    setCurrentTime(newTime);
  };

  const cycleSpeed = () => {
    const speeds = [1, 1.25, 1.5, 0.8];
    const nextIdx = (speeds.indexOf(playbackRate) + 1) % speeds.length;
    const nextSpeed = speeds[nextIdx];
    setPlaybackRate(nextSpeed);
    if (audioRef.current) {
      audioRef.current.playbackRate = nextSpeed;
    }
  };

  const toggleMute = () => {
    if (!audioRef.current) return;
    const nextMute = !isMuted;
    audioRef.current.muted = nextMute;
    setIsMuted(nextMute);
  };

  const handleCopyScript = () => {
    if (!scriptData) return;
    const textToCopy =
      scriptLanguage === 'ur'
        ? scriptData.script_ur
        : scriptLanguage === 'roman'
        ? scriptData.script_roman
        : scriptData.script_en;

    navigator.clipboard.writeText(textToCopy);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  if (!audioPath) {
    return null;
  }

  const progressPct = duration > 0 ? Math.min(100, (currentTime / duration) * 100) : 0;

  return (
    <section
      aria-label="Audio Story Player"
      className="rounded-3xl border border-brand-gold/30 dark:border-brand-gold/35 bg-gradient-to-br from-[#0B1713] via-[#10221B] to-[#0B1612] text-white p-5 sm:p-7 shadow-xl relative overflow-hidden transition-all duration-300"
    >
      {/* Decorative Ambient Glows */}
      <div className="absolute top-0 right-0 w-72 h-72 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none -mr-20 -mt-20" />
      <div className="absolute bottom-0 left-0 w-56 h-56 bg-amber-500/10 rounded-full blur-3xl pointer-events-none -ml-16 -mb-16" />

      {/* Hidden Native Audio Element */}
      <audio
        ref={audioRef}
        src={audioPath}
        preload="metadata"
        onTimeUpdate={() => {
          if (audioRef.current) setCurrentTime(audioRef.current.currentTime);
        }}
        onLoadedMetadata={() => {
          if (audioRef.current) {
            setDuration(audioRef.current.duration);
            audioRef.current.playbackRate = playbackRate;
          }
        }}
        onEnded={() => {
          setIsPlaying(false);
          setCurrentTime(0);
        }}
        onError={() => {
          setAudioError(true);
          setIsPlaying(false);
        }}
      />

      {/* Header Info Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-white/10 relative z-10">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-emerald-500/25 to-amber-500/15 border border-emerald-400/30 flex items-center justify-center text-emerald-300 shadow-inner">
            <Headphones className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-300">
                Audio Story Narration
              </span>
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-amber-500/15 text-amber-300 border border-amber-400/30">
                <Sparkles className="w-2.5 h-2.5" />
                <span>کہانی سنیں</span>
              </span>
            </div>
            <p className="text-xs text-white/75 mt-0.5">
              <span>{topicTitleEn || 'Complete Storytelling Explanation'}</span>
              {topicTitleUr && (
                <span className="font-urdu mr-1.5 text-xs text-emerald-300 font-medium">
                  {' '}• {topicTitleUr}
                </span>
              )}
            </p>
          </div>
        </div>

        {/* Equalizer Wave Animation */}
        <div
          className={`flex items-end gap-1 h-7 px-3 py-1.5 rounded-full border transition-all ${
            isPlaying
              ? 'bg-emerald-500/15 border-emerald-400/30'
              : 'bg-white/5 border-white/10 opacity-60'
          }`}
          title={isPlaying ? 'Playing...' : 'Ready to play'}
        >
          <span className={`w-1 rounded-full bg-emerald-400 ${isPlaying ? 'animate-bounce h-3 [animation-delay:0ms]' : 'h-1.5'}`} />
          <span className={`w-1 rounded-full bg-amber-300 ${isPlaying ? 'animate-bounce h-4 [animation-delay:120ms]' : 'h-2.5'}`} />
          <span className={`w-1 rounded-full bg-emerald-300 ${isPlaying ? 'animate-bounce h-2.5 [animation-delay:240ms]' : 'h-2'}`} />
          <span className={`w-1 rounded-full bg-amber-400 ${isPlaying ? 'animate-bounce h-4 [animation-delay:360ms]' : 'h-3'}`} />
          <span className={`w-1 rounded-full bg-emerald-400 ${isPlaying ? 'animate-bounce h-3 [animation-delay:480ms]' : 'h-1.5'}`} />
        </div>
      </div>

      {/* Audio Hook Quote (if available) */}
      {scriptData?.audioHook && (
        <div className="pt-3.5 pb-1 relative z-10" dir="rtl">
          <p className="font-urdu text-sm sm:text-base text-amber-100/90 font-medium leading-[2.4] italic">
            "{scriptData.audioHook}"
          </p>
        </div>
      )}

      {/* Main Player Controls & Timeline */}
      <div className="pt-4 space-y-3.5 relative z-10">
        {/* Custom Gradient Progress Bar + Scrubber */}
        <div className="space-y-1.5">
          <div className="relative h-2.5 w-full rounded-full bg-white/10 overflow-hidden">
            <div
              className="absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-emerald-400 via-teal-300 to-amber-300 transition-all duration-150"
              style={{ width: `${progressPct}%` }}
            />
            <input
              type="range"
              min={0}
              max={duration || 100}
              step={0.1}
              value={currentTime}
              onChange={handleSeek}
              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
              aria-label="Audio timeline progress"
            />
          </div>

          {/* Time Labels */}
          <div className="flex justify-between items-center text-[11px] font-mono text-white/65 font-medium px-0.5">
            <span>{formatTime(currentTime)}</span>
            <span>{formatTime(duration)}</span>
          </div>
        </div>

        {/* Buttons Control Row (True Mathematical Centering via 3-Column Grid) */}
        <div className="grid grid-cols-3 items-center gap-2 pt-1">
          {/* Left: Speed Controller */}
          <div className="justify-self-start">
            <button
              onClick={cycleSpeed}
              className="px-3 py-1.5 rounded-xl border border-white/15 bg-white/5 hover:bg-white/10 text-xs font-bold text-white hover:border-emerald-400/50 transition-all"
              title="Change playback speed"
            >
              {playbackRate}x
            </button>
          </div>

          {/* Center: Rewind, Glowing Play/Pause, Forward */}
          <div className="justify-self-center flex items-center gap-2 sm:gap-3.5">
            <button
              onClick={handleRewind10}
              className="p-2 sm:p-2.5 rounded-full text-white/75 hover:text-emerald-300 hover:bg-white/10 transition-colors"
              title="Rewind 10 seconds"
              aria-label="Rewind 10 seconds"
            >
              <RotateCcw className="w-4 h-4" />
            </button>

            <button
              onClick={togglePlay}
              className="w-14 h-14 rounded-full bg-gradient-to-br from-emerald-400 via-brand-green to-teal-600 hover:brightness-110 text-white flex items-center justify-center shadow-lg shadow-emerald-500/30 ring-4 ring-emerald-400/15 hover:scale-105 active:scale-95 transition-all"
              title={isPlaying ? 'Pause' : 'Play audio story'}
              aria-label={isPlaying ? 'Pause' : 'Play'}
            >
              {isPlaying ? <Pause className="w-6 h-6 fill-current" /> : <Play className="w-6 h-6 fill-current ml-0.5" />}
            </button>

            <button
              onClick={handleForward10}
              className="p-2 sm:p-2.5 rounded-full text-white/75 hover:text-emerald-300 hover:bg-white/10 transition-colors"
              title="Forward 10 seconds"
              aria-label="Forward 10 seconds"
            >
              <RotateCw className="w-4 h-4" />
            </button>
          </div>

          {/* Right: Volume & Read Script Drawer Toggle */}
          <div className="justify-self-end flex items-center gap-1.5 sm:gap-2">
            <button
              onClick={toggleMute}
              className="p-2 rounded-xl text-white/75 hover:text-emerald-300 hover:bg-white/10 transition-colors"
              title={isMuted ? 'Unmute' : 'Mute'}
              aria-label="Toggle mute"
            >
              {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
            </button>

            <button
              onClick={() => setShowScript(!showScript)}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-semibold transition-all ${
                showScript
                  ? 'bg-brand-green text-white border-brand-green shadow-xs'
                  : 'border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark text-text-light dark:text-text-dark hover:border-brand-green'
              }`}
              title="Read complete narration text"
            >
              <FileText className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">تحریر دیکھیں</span>
              <span className="sm:hidden">Script</span>
              {showScript ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
            </button>
          </div>
        </div>

        {/* Audio Error Fallback */}
        {audioError && (
          <p className="text-xs text-rose-500 dark:text-rose-400 pt-1 text-center font-medium">
            آڈیو چلانے میں مسئلہ ہوا۔ براہ کرم چیک کریں کہ براؤزر نے آڈیو بلاک تو نہیں کیا۔
          </p>
        )}
      </div>

      {/* Expandable Story Script Drawer */}
      {showScript && scriptData && (
        <div className="mt-5 pt-4 border-t border-black/10 dark:border-white/10 space-y-3 animate-in fade-in slide-in-from-top-2 duration-200">
          <div className="flex flex-wrap items-center justify-between gap-2">
            {/* Language Switcher Tabs */}
            <div className="flex items-center gap-1 p-0.5 rounded-xl bg-black/5 dark:bg-white/5 border border-border-light dark:border-border-dark text-xs">
              <button
                onClick={() => setScriptLanguage('ur')}
                className={`px-3 py-1 rounded-lg font-bold transition-all ${
                  scriptLanguage === 'ur'
                    ? 'bg-brand-green text-white shadow-xs'
                    : 'text-text-mutedLight dark:text-text-mutedDark hover:text-text-light'
                }`}
              >
                اردو
              </button>
              <button
                onClick={() => setScriptLanguage('roman')}
                className={`px-3 py-1 rounded-lg font-bold transition-all ${
                  scriptLanguage === 'roman'
                    ? 'bg-brand-green text-white shadow-xs'
                    : 'text-text-mutedLight dark:text-text-mutedDark hover:text-text-light'
                }`}
              >
                Roman Urdu
              </button>
              <button
                onClick={() => setScriptLanguage('en')}
                className={`px-3 py-1 rounded-lg font-bold transition-all ${
                  scriptLanguage === 'en'
                    ? 'bg-brand-green text-white shadow-xs'
                    : 'text-text-mutedLight dark:text-text-mutedDark hover:text-text-light'
                }`}
              >
                English
              </button>
            </div>

            {/* Copy Script Button */}
            <button
              onClick={handleCopyScript}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-medium text-text-mutedLight dark:text-text-mutedDark hover:text-brand-green dark:hover:text-emerald-400 transition-colors"
              title="Copy story text to clipboard"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? 'Copied' : 'Copy Text'}</span>
            </button>
          </div>

          {/* Script Content Card */}
          <div
            className={`p-4 sm:p-5 rounded-2xl bg-surfaceElevated-light dark:bg-surfaceElevated-dark border border-border-light dark:border-border-dark max-h-80 overflow-y-auto ${
              scriptLanguage === 'ur' ? 'font-urdu' : 'font-sans'
            }`}
            dir={scriptLanguage === 'ur' ? 'rtl' : 'ltr'}
          >
            <p
              className={`text-text-light dark:text-text-dark select-text whitespace-pre-line ${
                scriptLanguage === 'ur'
                  ? 'text-sm sm:text-base leading-[2.8] sm:leading-[3.2] font-medium'
                  : 'text-xs sm:text-sm leading-relaxed'
              }`}
            >
              {scriptLanguage === 'ur'
                ? scriptData.script_ur
                : scriptLanguage === 'roman'
                ? scriptData.script_roman
                : scriptData.script_en}
            </p>
          </div>
        </div>
      )}
    </section>
  );
};
