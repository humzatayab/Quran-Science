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
import ikhtilafScriptsData from '../data/ikhtilaf-audio-scripts.json';
import ikhtilafScriptsBatch2 from '../data/ikhtilaf-audio-scripts-batch2.json';

export const IKHTILAF_AUDIO_MAP: Record<string, string> = {
  'rafa-ul-yadain': 'audio/ikhtilaf/rafa-ul-yadain.wav',
  'ameen-bil-jahr': 'audio/ikhtilaf/ameen-bil-jahr.wav',
  'qiraat-khalaf-al-imam': 'audio/ikhtilaf/qiraat-khalaf-al-imam.wav',
  'hath-bandhna-qiyam': 'audio/ikhtilaf/hath-bandhna-qiyam.wav',
  'taraweeh-8-ya-20': 'audio/ikhtilaf/taraweeh-8-ya-20.wav',
  'witr-ka-tareeqa': 'audio/ikhtilaf/witr-ka-tareeqa.wav',
  'teen-talaq-ek-majlis': 'audio/ikhtilaf/teen-talaq-ek-majlis.wav',
  'farz-namaz-ijtimai-dua': 'audio/ikhtilaf/farz-namaz-ijtimai-dua.wav',
  'jurabon-par-masah': 'audio/ikhtilaf/jurabon-par-masah.wav',
  'bismillah-jahri-ya-sirri': 'audio/ikhtilaf/bismillah-jahri-ya-sirri.wav',
  'masbooq-ruku-rakah': 'audio/ikhtilaf/masbooq-ruku-rakah.wav',
  'qabron-par-dua-waseela': 'audio/ikhtilaf/qabron-par-dua-waseela.wav',
};

const AUDIO_PLAY_EVENT = 'aafaq-ikhtilaf-audio-play';

interface IkhtilafAudioPlayerProps {
  slug: string;
  titleRomanUr?: string;
  titleUr?: string;
  variant?: 'full' | 'compact';
}

const formatTime = (seconds: number): string => {
  if (isNaN(seconds) || seconds < 0) return '00:00';
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
};

export const IkhtilafAudioPlayer: React.FC<IkhtilafAudioPlayerProps> = ({
  slug,
  titleRomanUr,
  titleUr,
  variant = 'full',
}) => {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const instanceId = useRef<string>(`${slug}-${Math.random().toString(36).slice(2, 8)}`);

  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [currentTime, setCurrentTime] = useState<number>(0);
  const [duration, setDuration] = useState<number>(0);
  const [playbackRate, setPlaybackRate] = useState<number>(1);
  const [isMuted, setIsMuted] = useState<boolean>(false);
  const [showScript, setShowScript] = useState<boolean>(false);
  const [copied, setCopied] = useState<boolean>(false);
  const [audioError, setAudioError] = useState<boolean>(false);

  const audioPath = useMemo(() => {
    const rel = IKHTILAF_AUDIO_MAP[slug] || `audio/ikhtilaf/${slug}.wav`;
    const base = import.meta.env.BASE_URL || '/';
    const cleanBase = base.endsWith('/') ? base : `${base}/`;
    return `${cleanBase}${rel}`;
  }, [slug]);

  const scriptData = useMemo(() => {
    return (
      ikhtilafScriptsData.topics.find((t) => t.slug === slug) ||
      ikhtilafScriptsBatch2.topics.find((t) => t.slug === slug) ||
      null
    );
  }, [slug]);

  // Pause this player if another Ikhtilaf player starts playing
  useEffect(() => {
    const handleOtherPlay = (e: Event) => {
      const customEvent = e as CustomEvent<{ id: string }>;
      if (customEvent.detail?.id !== instanceId.current && audioRef.current && !audioRef.current.paused) {
        audioRef.current.pause();
        setIsPlaying(false);
      }
    };
    window.addEventListener(AUDIO_PLAY_EVENT, handleOtherPlay);
    return () => window.removeEventListener(AUDIO_PLAY_EVENT, handleOtherPlay);
  }, []);

  // Reset on slug change
  useEffect(() => {
    setIsPlaying(false);
    setCurrentTime(0);
    setDuration(0);
    setAudioError(false);
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
  }, [slug]);

  const stopCardNavigation = (e: React.MouseEvent | React.ChangeEvent) => {
    e.preventDefault();
    e.stopPropagation();
  };

  const togglePlay = (e: React.MouseEvent) => {
    stopCardNavigation(e);
    if (!audioRef.current || !audioPath) return;

    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      window.dispatchEvent(new CustomEvent(AUDIO_PLAY_EVENT, { detail: { id: instanceId.current } }));
      audioRef.current
        .play()
        .then(() => {
          setIsPlaying(true);
          setAudioError(false);
        })
        .catch((err) => {
          console.warn('Ikhtilaf audio playback failed:', err);
          setAudioError(true);
          setIsPlaying(false);
        });
    }
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    e.stopPropagation();
    const newTime = parseFloat(e.target.value);
    setCurrentTime(newTime);
    if (audioRef.current) {
      audioRef.current.currentTime = newTime;
    }
  };

  const handleRewind10 = (e: React.MouseEvent) => {
    stopCardNavigation(e);
    if (!audioRef.current) return;
    const newTime = Math.max(0, audioRef.current.currentTime - 10);
    audioRef.current.currentTime = newTime;
    setCurrentTime(newTime);
  };

  const handleForward10 = (e: React.MouseEvent) => {
    stopCardNavigation(e);
    if (!audioRef.current) return;
    const newTime = Math.min(duration || 9999, audioRef.current.currentTime + 10);
    audioRef.current.currentTime = newTime;
    setCurrentTime(newTime);
  };

  const cycleSpeed = (e: React.MouseEvent) => {
    stopCardNavigation(e);
    const speeds = [1, 1.25, 1.5, 0.8];
    const nextIdx = (speeds.indexOf(playbackRate) + 1) % speeds.length;
    const nextSpeed = speeds[nextIdx];
    setPlaybackRate(nextSpeed);
    if (audioRef.current) {
      audioRef.current.playbackRate = nextSpeed;
    }
  };

  const toggleMute = (e: React.MouseEvent) => {
    stopCardNavigation(e);
    if (!audioRef.current) return;
    const nextMute = !isMuted;
    audioRef.current.muted = nextMute;
    setIsMuted(nextMute);
  };

  const handleCopyScript = () => {
    if (!scriptData) return;
    navigator.clipboard.writeText(scriptData.script_roman);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  if (!audioPath) {
    return null;
  }

  const audioElement = (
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
  );

  // ================= COMPACT CARD PLAYER =================
  if (variant === 'compact') {
    const fallbackDurationText = scriptData ? `~${scriptData.estimatedMinutes} min` : 'Audio';

    return (
      <div
        onClick={(e) => {
          e.preventDefault();
          e.stopPropagation();
        }}
        className={`mt-4 rounded-2xl border p-3 transition-all duration-200 ${
          isPlaying
            ? 'border-brand-green/60 dark:border-emerald-400/60 bg-emerald-500/10 dark:bg-emerald-500/15 shadow-sm'
            : 'border-border-light dark:border-border-dark bg-surfaceElevated-light/70 dark:bg-surfaceElevated-dark/70 hover:border-brand-green/40'
        }`}
      >
        {audioElement}

        <div className="flex items-center gap-3">
          {/* Play / Pause Button */}
          <button
            type="button"
            onClick={togglePlay}
            className="w-10 h-10 rounded-xl bg-gradient-to-tr from-brand-green to-emerald-600 hover:from-emerald-700 hover:to-emerald-500 text-white flex items-center justify-center shrink-0 shadow-md shadow-brand-green/20 hover:scale-105 active:scale-95 transition-all"
            title={isPlaying ? 'Pause audio' : 'Play audio explanation'}
            aria-label={isPlaying ? 'Pause audio' : 'Play audio explanation'}
          >
            {isPlaying ? (
              <Pause className="w-4 h-4 fill-current" />
            ) : (
              <Play className="w-4 h-4 fill-current ml-0.5" />
            )}
          </button>

          {/* Title, Scrubber & Time */}
          <div className="flex-1 min-w-0 space-y-1.5">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-1.5 min-w-0">
                <Headphones className="w-3.5 h-3.5 text-brand-green dark:text-emerald-400 shrink-0" />
                <span className="text-xs font-bold text-text-light dark:text-text-dark truncate">
                  {isPlaying ? 'Sun rahe hain...' : 'Audio Suniye (Roman Urdu)'}
                </span>
              </div>

              <div className="flex items-center gap-1.5 shrink-0">
                {isPlaying && (
                  <div className="flex items-end gap-0.5 h-3 px-1">
                    <span className="w-0.5 bg-brand-green dark:bg-emerald-400 rounded-full animate-bounce [animation-delay:0ms] h-2"></span>
                    <span className="w-0.5 bg-brand-green dark:bg-emerald-400 rounded-full animate-bounce [animation-delay:150ms] h-3"></span>
                    <span className="w-0.5 bg-brand-green dark:bg-emerald-400 rounded-full animate-bounce [animation-delay:300ms] h-1.5"></span>
                  </div>
                )}
                <button
                  type="button"
                  onClick={cycleSpeed}
                  className="px-1.5 py-0.5 rounded-md bg-black/5 dark:bg-white/10 text-[10px] font-bold text-text-mutedLight dark:text-text-mutedDark hover:text-brand-green dark:hover:text-emerald-400 transition-colors"
                  title="Playback speed"
                >
                  {playbackRate}x
                </button>
              </div>
            </div>

            {/* Progress Bar & Time */}
            <div className="flex items-center gap-2">
              <input
                type="range"
                min={0}
                max={duration || 100}
                step={0.5}
                value={currentTime}
                onChange={handleSeek}
                onClick={(e) => e.stopPropagation()}
                className="w-full h-1.5 bg-black/10 dark:bg-white/15 rounded-lg appearance-none cursor-pointer accent-brand-green dark:accent-emerald-400 focus:outline-none"
                aria-label="Audio progress"
              />
              <span className="text-[10px] font-mono font-medium text-text-mutedLight dark:text-text-mutedDark shrink-0">
                {duration > 0 ? `${formatTime(currentTime)} / ${formatTime(duration)}` : fallbackDurationText}
              </span>
            </div>
          </div>
        </div>

        {audioError && (
          <p className="text-[10px] text-text-mutedLight dark:text-text-mutedDark mt-1.5 font-medium">
            Audio jald add hogi • Andar Roman Urdu script tayyar hai
          </p>
        )}
      </div>
    );
  }

  // ================= FULL DETAIL PAGE PLAYER =================
  const progressPct = duration > 0 ? Math.min(100, (currentTime / duration) * 100) : 0;

  return (
    <section
      aria-label="Ikhtilaf Audio Explanation Player"
      className="rounded-3xl border border-brand-gold/30 dark:border-brand-gold/35 bg-gradient-to-br from-[#0B1713] via-[#10221B] to-[#0B1612] text-white p-5 sm:p-7 shadow-xl relative overflow-hidden transition-all duration-300"
    >
      {/* Decorative Ambient Glows */}
      <div className="absolute top-0 right-0 w-72 h-72 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none -mr-20 -mt-20" />
      <div className="absolute bottom-0 left-0 w-56 h-56 bg-amber-500/10 rounded-full blur-3xl pointer-events-none -ml-16 -mb-16" />

      {audioElement}

      {/* Header Info Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-white/10 relative z-10">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-emerald-500/25 to-amber-500/15 border border-emerald-400/30 flex items-center justify-center text-emerald-300 shadow-inner">
            <Headphones className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-300">
                Audio Explanation (Roman Urdu)
              </span>
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-amber-500/15 text-amber-300 border border-amber-400/30">
                <Sparkles className="w-2.5 h-2.5" />
                <span>بنا پڑھے سنیں</span>
              </span>
            </div>
            <p className="text-xs text-white/75 mt-0.5">
              <span>{titleRomanUr || 'Complete 5-Step Audio Summary'}</span>
              {titleUr && (
                <span className="font-urdu mr-1.5 text-xs text-emerald-300 font-medium">
                  {' '}• {titleUr}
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

          <div className="flex justify-between items-center text-[11px] font-mono text-white/65 font-medium px-0.5">
            <span>{formatTime(currentTime)}</span>
            <span>{duration > 0 ? formatTime(duration) : scriptData ? `~${scriptData.estimatedMinutes}:00` : '00:00'}</span>
          </div>
        </div>

        {/* Buttons Control Row (True Mathematical Centering via 3-Column Grid) */}
        <div className="grid grid-cols-3 items-center gap-2 pt-1">
          {/* Left: Speed Controller */}
          <div className="justify-self-start">
            <button
              type="button"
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
              type="button"
              onClick={handleRewind10}
              className="p-2 sm:p-2.5 rounded-full text-white/75 hover:text-emerald-300 hover:bg-white/10 transition-colors"
              title="Rewind 10 seconds"
              aria-label="Rewind 10 seconds"
            >
              <RotateCcw className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={togglePlay}
              className="w-14 h-14 rounded-full bg-gradient-to-br from-emerald-400 via-brand-green to-teal-600 hover:brightness-110 text-white flex items-center justify-center shadow-lg shadow-emerald-500/30 ring-4 ring-emerald-400/15 hover:scale-105 active:scale-95 transition-all"
              title={isPlaying ? 'Pause' : 'Play audio explanation'}
              aria-label={isPlaying ? 'Pause' : 'Play'}
            >
              {isPlaying ? <Pause className="w-6 h-6 fill-current" /> : <Play className="w-6 h-6 fill-current ml-0.5" />}
            </button>

            <button
              type="button"
              onClick={handleForward10}
              className="p-2 sm:p-2.5 rounded-full text-white/75 hover:text-emerald-300 hover:bg-white/10 transition-colors"
              title="Forward 10 seconds"
              aria-label="Forward 10 seconds"
            >
              <RotateCw className="w-4 h-4" />
            </button>
          </div>

          {/* Right: Volume & Script Toggle */}
          <div className="justify-self-end flex items-center gap-1.5 sm:gap-2">
            <button
              type="button"
              onClick={toggleMute}
              className="p-2 rounded-xl text-white/75 hover:text-emerald-300 hover:bg-white/10 transition-colors"
              title={isMuted ? 'Unmute' : 'Mute'}
              aria-label="Toggle mute"
            >
              {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
            </button>

            {scriptData && (
              <button
                type="button"
                onClick={() => setShowScript(!showScript)}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-semibold transition-all ${
                  showScript
                    ? 'bg-brand-green text-white border-brand-green shadow-md'
                    : 'border-white/15 bg-white/5 hover:bg-white/10 text-white hover:border-emerald-400/50'
                }`}
                title="Read complete audio script"
              >
                <FileText className="w-3.5 h-3.5" />
                <span>Script Parhein</span>
                {showScript ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
              </button>
            )}
          </div>
        </div>

        {audioError && (
          <p className="text-xs text-rose-400 pt-1 text-center font-medium">
            Audio chalane mein masla hua. Barah-e-karam check karein ke browser ne audio block toh nahi kiya.
          </p>
        )}
      </div>

      {/* Expandable Script Drawer */}
      {showScript && scriptData && (
        <div className="mt-5 pt-4 border-t border-white/10 space-y-3 animate-in fade-in slide-in-from-top-2 duration-200 relative z-10">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-bold text-emerald-300">
              Roman Urdu Audio Script ({scriptData.wordCount} words)
            </span>
            <button
              type="button"
              onClick={handleCopyScript}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-medium bg-white/5 border border-white/10 text-white/80 hover:text-emerald-300 hover:border-emerald-400/40 transition-colors"
              title="Copy script text"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? 'Copied' : 'Copy Text'}</span>
            </button>
          </div>

          <div className="p-4 sm:p-5 rounded-2xl bg-black/30 border border-white/10 max-h-72 overflow-y-auto">
            <p className="text-xs sm:text-sm text-white/85 leading-relaxed select-text">
              {scriptData.script_roman}
            </p>
          </div>
        </div>
      )}
    </section>
  );
};
