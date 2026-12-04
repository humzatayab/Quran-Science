import React, { useState, useMemo } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  Bookmark,
  BookOpen,
  Trash2,
  Compass,
  Copy,
  Check,
  ChevronRight,
  HeartHandshake,
  ArrowRight,
  Folder,
  FolderPlus,
  StickyNote,
  Search,
  Pin,
  Edit3,
} from 'lucide-react';
import { useBookmarks } from '../hooks/useBookmarks';
import {
  useNotes,
  NoteTargetType,
  NoteCategoryTag,
  StudyNote,
  NOTE_TAG_META,
  NOTE_COLOR_META,
} from '../hooks/useNotes';
import { NoteModal } from '../components/NoteModal';
import { formatAyahWithEndMarker } from '../lib/arabicUtils';

export const Bookmarks: React.FC = () => {
  const [searchParams] = useSearchParams();
  const initialTab = searchParams.get('tab');
  const [activeTab, setActiveTab] = useState<'topics' | 'ayat' | 'duas' | 'guides' | 'notes'>(
    initialTab === 'notes' || initialTab === 'ayat' || initialTab === 'duas' || initialTab === 'guides'
      ? initialTab
      : 'topics'
  );
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [selectedFolder, setSelectedFolder] = useState<string>('all');
  const [showNewFolderInput, setShowNewFolderInput] = useState(false);
  const [newFolderName, setNewFolderName] = useState('');

  // Notes tab state
  const [selectedCollection, setSelectedCollection] = useState<string>('all');
  const [noteTargetFilter, setNoteTargetFilter] = useState<'all' | NoteTargetType>('all');
  const [noteTagFilter, setNoteTagFilter] = useState<'all' | NoteCategoryTag>('all');
  const [noteSearch, setNoteSearch] = useState('');
  const [showNewCollectionInput, setShowNewCollectionInput] = useState(false);
  const [newCollectionName, setNewCollectionName] = useState('');
  const [editingNote, setEditingNote] = useState<StudyNote | null>(null);

  const {
    notes,
    collections,
    createCollection,
    deleteCollection,
    moveNoteToCollection,
    togglePinNote,
    deleteNote,
  } = useNotes();

  const {
    topics,
    ayat,
    duas = [],
    guides = [],
    folders = [],
    createFolder,
    deleteFolder,
    moveAyahToFolder,
    removeTopicBookmark,
    removeAyahBookmark,
    removeDuaBookmark,
    removeGuideBookmark,
    clearAllBookmarks,
  } = useBookmarks();

  const filteredAyat = useMemo(() => {
    if (selectedFolder === 'all') return ayat;
    return ayat.filter((a) => (a.folder || 'General') === selectedFolder);
  }, [ayat, selectedFolder]);

  const filteredNotes = useMemo(() => {
    const q = noteSearch.trim().toLowerCase();
    return [...notes]
      .filter((n) => {
        if (selectedCollection !== 'all' && n.collection !== selectedCollection) return false;
        if (noteTargetFilter !== 'all' && n.targetType !== noteTargetFilter) return false;
        if (noteTagFilter !== 'all' && n.tag !== noteTagFilter) return false;
        if (q) {
          const hay = `${n.title} ${n.body} ${(n.pointers || []).join(' ')} ${n.targetTitle} ${n.collection}`.toLowerCase();
          if (!hay.includes(q)) return false;
        }
        return true;
      })
      .sort((a, b) => Number(b.pinned) - Number(a.pinned) || b.updatedAt - a.updatedAt);
  }, [notes, selectedCollection, noteTargetFilter, noteTagFilter, noteSearch]);

  const handleCreateCollection = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = newCollectionName.trim();
    if (!trimmed) return;
    createCollection(trimmed);
    setSelectedCollection(trimmed);
    setNewCollectionName('');
    setShowNewCollectionInput(false);
  };

  const handleCreateFolder = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = newFolderName.trim();
    if (!trimmed) return;
    createFolder(trimmed);
    setSelectedFolder(trimmed);
    setNewFolderName('');
    setShowNewFolderInput(false);
  };

  const handleCopyAyah = (id: string, arabic: string, en: string, ur: string, ref: string) => {
    const text = `${arabic}\n\n"${en}"\n"${ur}"\n[Surah ${ref}]`;
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleCopyDua = (id: string, arabic: string, romanUr: string, ur: string, en: string, ref: string) => {
    const text = `${arabic}\n\n[Roman Urdu]: "${romanUr}"\n[Urdu]: "${ur}"\n[English]: "${en}"\n[Reference]: ${ref}`;
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6 sm:space-y-8 animate-in fade-in duration-200">
      {/* Page Header with Action Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-border-light dark:border-border-dark">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-text-light dark:text-text-dark tracking-tight">
            Saved Bookmarks &amp; Notes
          </h1>
          <p className="text-xs sm:text-sm text-text-mutedLight dark:text-text-mutedDark mt-1">
            Persisted locally in your device's browser storage for offline recall.
          </p>
        </div>

        {/* Clear Bookmarks & Backup Link */}
        <div className="flex items-center gap-2">
          <Link
            to="/settings"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark text-xs font-semibold text-text-mutedLight dark:text-text-mutedDark hover:text-brand-green transition-colors"
            title="Full Backup Export & Import is in Settings"
          >
            <span>Backup in Settings</span>
          </Link>

          {(topics.length > 0 || ayat.length > 0 || duas.length > 0) && (
            <button
              onClick={() => {
                if (window.confirm('Are you sure you want to clear all saved bookmarks?')) {
                  clearAllBookmarks();
                }
              }}
              className="p-2 rounded-xl border border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/30 transition-colors"
              title="Clear all bookmarks"
            >
              <Trash2 className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* Segmented Tab Controls */}
      <div className="flex items-center gap-2 border-b border-border-light dark:border-border-dark overflow-x-auto pb-1 scrollbar-none">
        <button
          onClick={() => setActiveTab('topics')}
          className={`pb-3 px-3 text-sm font-semibold flex items-center gap-2 border-b-2 shrink-0 transition-all ${
            activeTab === 'topics'
              ? 'border-brand-green text-brand-green dark:text-emerald-400'
              : 'border-transparent text-text-mutedLight dark:text-text-mutedDark hover:text-text-light'
          }`}
        >
          <Compass className="w-4 h-4" />
          <span>Saved Topics ({topics.length})</span>
        </button>

        <button
          onClick={() => setActiveTab('ayat')}
          className={`pb-3 px-3 text-sm font-semibold flex items-center gap-2 border-b-2 shrink-0 transition-all ${
            activeTab === 'ayat'
              ? 'border-brand-green text-brand-green dark:text-emerald-400'
              : 'border-transparent text-text-mutedLight dark:text-text-mutedDark hover:text-text-light'
          }`}
        >
          <BookOpen className="w-4 h-4" />
          <span>Saved Ayat ({ayat.length})</span>
        </button>

        <button
          onClick={() => setActiveTab('duas')}
          className={`pb-3 px-3 text-sm font-semibold flex items-center gap-2 border-b-2 shrink-0 transition-all ${
            activeTab === 'duas'
              ? 'border-brand-green text-brand-green dark:text-emerald-400'
              : 'border-transparent text-text-mutedLight dark:text-text-mutedDark hover:text-text-light'
          }`}
        >
          <HeartHandshake className="w-4 h-4" />
          <span>Saved Duas ({duas.length})</span>
        </button>

        <button
          onClick={() => setActiveTab('guides')}
          className={`pb-3 px-3 text-sm font-semibold flex items-center gap-2 border-b-2 shrink-0 transition-all ${
            activeTab === 'guides'
              ? 'border-brand-green text-brand-green dark:text-emerald-400'
              : 'border-transparent text-text-mutedLight dark:text-text-mutedDark hover:text-text-light'
          }`}
        >
          <BookOpen className="w-4 h-4" />
          <span>Saved Guides ({guides.length})</span>
        </button>

        <button
          onClick={() => setActiveTab('notes')}
          className={`pb-3 px-3 text-sm font-semibold flex items-center gap-2 border-b-2 shrink-0 transition-all ${
            activeTab === 'notes'
              ? 'border-brand-green text-brand-green dark:text-emerald-400'
              : 'border-transparent text-text-mutedLight dark:text-text-mutedDark hover:text-text-light'
          }`}
        >
          <StickyNote className="w-4 h-4" />
          <span>My Notes ({notes.length})</span>
        </button>
      </div>

      {/* Tab: Saved Topics */}
      {activeTab === 'topics' && (
        <div className="space-y-4">
          {topics.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {topics.map((item) => (
                <div
                  key={item.slug}
                  className="p-4 sm:p-5 rounded-2xl border border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark shadow-sm hover:border-brand-green transition-all flex flex-col justify-between group"
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[11px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-md bg-brand-green/10 text-brand-green dark:text-emerald-400">
                        {item.category.replace('-', ' ')}
                      </span>
                      <button
                        onClick={() => removeTopicBookmark(item.slug)}
                        className="p-1 rounded-lg text-text-mutedLight dark:text-text-mutedDark hover:text-rose-500 hover:bg-black/5 dark:hover:bg-white/5 transition-colors"
                        title="Remove topic bookmark"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <Link to={`/topics/${item.slug}`} className="block">
                      <h3 className="text-base font-bold text-text-light dark:text-text-dark group-hover:text-brand-green dark:group-hover:text-emerald-400 transition-colors">
                        {item.titleEn}
                      </h3>
                      <p className="font-urdu text-sm text-brand-green dark:text-emerald-400 mt-1" dir="rtl">
                        {item.titleUr}
                      </p>
                    </Link>
                  </div>

                  <div className="mt-4 pt-3 border-t border-border-light dark:border-border-dark flex items-center justify-between text-xs">
                    <span className="text-text-mutedLight dark:text-text-mutedDark text-[11px]">
                      Saved {new Date(item.savedAt).toLocaleDateString()}
                    </span>
                    <Link
                      to={`/topics/${item.slug}`}
                      className="font-semibold text-brand-green dark:text-emerald-400 flex items-center gap-1 group-hover:translate-x-0.5 transition-transform"
                    >
                      <span>Open Study</span>
                      <ChevronRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="p-8 sm:p-12 text-center rounded-2xl border border-dashed border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark space-y-3">
              <div className="w-12 h-12 rounded-full bg-brand-gold/10 text-brand-gold mx-auto flex items-center justify-center">
                <Bookmark className="w-6 h-6" />
              </div>
              <h3 className="text-base font-bold text-text-light dark:text-text-dark">
                No Topics Saved Yet
              </h3>
              <p className="text-xs sm:text-sm text-text-mutedLight dark:text-text-mutedDark max-w-sm mx-auto">
                While exploring scientific research topics, click the bookmark icon in the top header to save them here.
              </p>
              <div className="pt-2">
                <Link
                  to="/topics"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-brand-green text-white text-xs font-semibold shadow-sm"
                >
                  <Compass className="w-4 h-4" />
                  <span>Browse Topics Catalog</span>
                </Link>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Tab: Saved Ayat */}
      {activeTab === 'ayat' && (
        <div className="space-y-4">
          {/* Folders Management & Filters */}
          <div className="p-4 rounded-2xl border border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark space-y-3">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Folder className="w-4 h-4 text-brand-gold" />
                <span className="text-xs font-bold uppercase tracking-wider text-text-light dark:text-text-dark">
                  Ayat Folders (فولڈرز)
                </span>
                <span className="text-xs text-text-mutedLight dark:text-text-mutedDark">
                  ({folders.length} Folders)
                </span>
              </div>

              {!showNewFolderInput && (
                <button
                  type="button"
                  onClick={() => setShowNewFolderInput(true)}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-brand-green/10 text-brand-green dark:text-emerald-400 hover:bg-brand-green hover:text-white text-xs font-bold transition-all self-start sm:self-auto"
                >
                  <FolderPlus className="w-3.5 h-3.5" />
                  <span>+ New Folder</span>
                </button>
              )}
            </div>

            {/* Inline New Folder Input */}
            {showNewFolderInput && (
              <form onSubmit={handleCreateFolder} className="p-3 rounded-xl bg-brand-green/5 border border-brand-green/20 space-y-2">
                <label className="text-xs font-medium text-text-light dark:text-text-dark block">
                  Create New Folder:
                </label>
                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    value={newFolderName}
                    onChange={(e) => setNewFolderName(e.target.value)}
                    placeholder="e.g. Daily Recitation, Favorites, Memorization..."
                    className="flex-1 px-3 py-1.5 rounded-lg border border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark text-xs text-text-light dark:text-text-dark focus:outline-none focus:border-brand-green"
                    autoFocus
                  />
                  <button
                    type="submit"
                    disabled={!newFolderName.trim()}
                    className="px-3 py-1.5 rounded-lg bg-brand-green text-white text-xs font-semibold disabled:opacity-40 hover:bg-brand-greenHover transition-colors"
                  >
                    Add
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowNewFolderInput(false)}
                    className="px-2 py-1.5 rounded-lg text-xs text-text-mutedLight dark:text-text-mutedDark hover:text-text-light"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            )}

            {/* Folder Filter Chips */}
            <div className="flex items-center gap-1.5 flex-wrap pt-1">
              <button
                onClick={() => setSelectedFolder('all')}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition-all flex items-center gap-1.5 ${
                  selectedFolder === 'all'
                    ? 'border-brand-green bg-brand-green text-white shadow-xs'
                    : 'border-border-light dark:border-border-dark bg-surfaceElevated-light dark:bg-surfaceElevated-dark text-text-mutedLight dark:text-text-mutedDark hover:text-text-light'
                }`}
              >
                <span>All Folders</span>
                <span className="px-1.5 py-0.2 rounded-full text-[10px] bg-black/10 dark:bg-white/10">
                  {ayat.length}
                </span>
              </button>

              {folders.map((folder) => {
                const isSelected = selectedFolder === folder;
                const count = ayat.filter((a) => (a.folder || 'General') === folder).length;

                return (
                  <button
                    key={folder}
                    onClick={() => setSelectedFolder(folder)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition-all flex items-center gap-1.5 ${
                      isSelected
                        ? 'border-brand-green bg-brand-green text-white shadow-xs'
                        : 'border-border-light dark:border-border-dark bg-surfaceElevated-light dark:bg-surfaceElevated-dark text-text-mutedLight dark:text-text-mutedDark hover:text-text-light'
                    }`}
                  >
                    <Folder className="w-3 h-3" />
                    <span>{folder}</span>
                    <span className="px-1.5 py-0.2 rounded-full text-[10px] bg-black/10 dark:bg-white/10">
                      {count}
                    </span>
                  </button>
                );
              })}

              {/* Delete folder button if custom non-General folder is active */}
              {selectedFolder !== 'all' && selectedFolder !== 'General' && (
                <button
                  onClick={() => {
                    if (
                      window.confirm(
                        `Are you sure you want to delete folder "${selectedFolder}"? Saved verses will be moved to General.`
                      )
                    ) {
                      deleteFolder(selectedFolder);
                      setSelectedFolder('all');
                    }
                  }}
                  className="px-2.5 py-1.5 rounded-xl border border-rose-200 dark:border-rose-900/40 text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/20 text-xs font-semibold transition-colors flex items-center gap-1 ml-auto"
                  title="Delete this folder"
                >
                  <Trash2 className="w-3 h-3" />
                  <span>Delete Folder</span>
                </button>
              )}
            </div>
          </div>

          {filteredAyat.length > 0 ? (
            <div className="space-y-4">
              {filteredAyat.map((item) => (
                <div
                  key={item.id}
                  className="p-5 sm:p-6 rounded-2xl border border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark space-y-4 shadow-sm"
                >
                  <div className="flex items-center justify-between pb-3 border-b border-border-light dark:border-border-dark gap-2 flex-wrap">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="px-2.5 py-1 rounded-lg bg-brand-green/10 text-brand-green dark:text-emerald-400 text-xs font-mono font-bold">
                        Surah {item.surah}:{item.ayah} ({item.surahName})
                      </span>

                      {/* Folder Dropdown Switcher */}
                      <div className="flex items-center gap-1.5">
                        <Folder className="w-3.5 h-3.5 text-brand-gold" />
                        <select
                          value={item.folder || 'General'}
                          onChange={(e) => moveAyahToFolder(item.surah, item.ayah, e.target.value)}
                          className="px-2 py-0.5 rounded-lg border border-border-light dark:border-border-dark bg-surfaceElevated-light dark:bg-surfaceElevated-dark text-xs font-semibold text-brand-green dark:text-emerald-400 focus:outline-none focus:border-brand-green"
                          title="Change folder"
                        >
                          {folders.map((f) => (
                            <option key={f} value={f}>
                              {f}
                            </option>
                          ))}
                        </select>
                      </div>

                      {item.topicTitle && item.topicSlug && (
                        <Link
                          to={`/topics/${item.topicSlug}`}
                          className="text-xs text-brand-gold hover:underline flex items-center gap-1 hidden sm:inline-flex"
                        >
                          <span>Topic: {item.topicTitle}</span>
                          <ChevronRight className="w-3 h-3" />
                        </Link>
                      )}
                    </div>

                    <div className="flex items-center gap-1.5">
                      <Link
                        to={`/quran/${item.surah}/${item.ayah}`}
                        className="p-1.5 rounded-lg border border-border-light dark:border-border-dark text-text-mutedLight dark:text-text-mutedDark hover:text-brand-green hover:border-brand-green text-xs font-medium flex items-center gap-1 transition-all"
                        title="Read in Quran Explorer"
                      >
                        <BookOpen className="w-4 h-4" />
                        <span className="hidden sm:inline text-[11px]">Quran</span>
                      </Link>

                      <button
                        onClick={() => handleCopyAyah(item.id, item.arabic, item.translationEn, item.translationUr, `${item.surah}:${item.ayah}`)}
                        className={`p-1.5 rounded-lg border text-xs font-medium transition-all ${
                          copiedId === item.id
                            ? 'bg-emerald-500 text-white border-emerald-500'
                            : 'border-border-light dark:border-border-dark text-text-mutedLight dark:text-text-mutedDark hover:text-brand-green'
                        }`}
                        title="Copy verse"
                      >
                        {copiedId === item.id ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                      </button>

                      <button
                        onClick={() => removeAyahBookmark(item.surah, item.ayah)}
                        className="p-1.5 rounded-lg border border-border-light dark:border-border-dark text-text-mutedLight dark:text-text-mutedDark hover:text-rose-500 hover:bg-black/5 dark:hover:bg-white/5 transition-colors"
                        title="Remove saved verse"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  {/* Arabic text in dedicated minimal card */}
                  <div className="p-4 rounded-xl bg-surfaceElevated-light dark:bg-surfaceElevated-dark border border-border-light dark:border-border-dark">
                    <div className="font-arabic text-xl sm:text-2xl text-center text-text-light dark:text-text-dark leading-loose" dir="rtl">
                      {formatAyahWithEndMarker(item.arabic, item.ayah)}
                    </div>
                  </div>

                  {/* Translations */}
                  <div className="space-y-2 pt-2 border-t border-border-light dark:border-border-dark text-xs sm:text-sm">
                    {item.translationEn && (
                      <p className="text-text-light dark:text-text-dark italic font-sans leading-relaxed">
                        "{item.translationEn}"
                      </p>
                    )}
                    {item.translationUr && (
                      <p className="font-urdu text-brand-green dark:text-emerald-400 text-sm sm:text-base pt-1" dir="rtl">
                        "{item.translationUr}"
                      </p>
                    )}
                  </div>

                  {item.topicSlug && (
                    <div className="pt-2 flex justify-end">
                      <Link
                        to={`/topics/${item.topicSlug}`}
                        className="text-xs font-semibold text-brand-green dark:text-emerald-400 hover:underline flex items-center gap-1"
                      >
                        <span>View in Scientific Study</span>
                        <ChevronRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  )}
                </div>
              ))}
            </div>
          ) : ayat.length > 0 ? (
            <div className="p-8 sm:p-12 text-center rounded-2xl border border-dashed border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark space-y-3">
              <div className="w-12 h-12 rounded-full bg-brand-gold/10 text-brand-gold mx-auto flex items-center justify-center">
                <Folder className="w-6 h-6" />
              </div>
              <h3 className="text-base font-bold text-text-light dark:text-text-dark">
                No Verses in "{selectedFolder}" Folder
              </h3>
              <p className="text-xs sm:text-sm text-text-mutedLight dark:text-text-mutedDark max-w-sm mx-auto">
                You haven't saved any verses into this folder yet. Select a verse and choose "{selectedFolder}" to organize it here.
              </p>
              <div className="pt-2">
                <button
                  onClick={() => setSelectedFolder('all')}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-brand-green text-white text-xs font-semibold shadow-sm"
                >
                  <span>View All Saved Verses</span>
                </button>
              </div>
            </div>
          ) : (
            <div className="p-8 sm:p-12 text-center rounded-2xl border border-dashed border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark space-y-3">
              <div className="w-12 h-12 rounded-full bg-brand-green/10 text-brand-green dark:text-emerald-400 mx-auto flex items-center justify-center">
                <BookOpen className="w-6 h-6" />
              </div>
              <h3 className="text-base font-bold text-text-light dark:text-text-dark">
                No Quranic Verses Saved Yet
              </h3>
              <p className="text-xs sm:text-sm text-text-mutedLight dark:text-text-mutedDark max-w-sm mx-auto">
                While reviewing Ayat in any scientific topic or the Quran Browser, click the bookmark icon on any card to save it into a folder.
              </p>
              <div className="pt-2">
                <Link
                  to="/quran"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-brand-green text-white text-xs font-semibold shadow-sm"
                >
                  <BookOpen className="w-4 h-4" />
                  <span>Open Quran Browser</span>
                </Link>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Tab: Saved Duas */}
      {activeTab === 'duas' && (
        <div className="space-y-4">
          {duas.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {duas.map((item) => (
                <div
                  key={item.id}
                  className="p-5 rounded-2xl border border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark space-y-4 shadow-sm flex flex-col justify-between group hover:border-brand-green/50 transition-all"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-brand-green/10 text-brand-green dark:text-emerald-400 border border-brand-green/20">
                        {item.category}
                      </span>

                      <div className="flex items-center gap-1.5">
                        <button
                          onClick={() =>
                            handleCopyDua(
                              item.id,
                              item.arabic,
                              item.translationRomanUr,
                              item.translationUr,
                              item.translationEn,
                              item.reference
                            )
                          }
                          className={`p-1.5 rounded-lg border text-xs font-medium transition-all ${
                            copiedId === item.id
                              ? 'bg-emerald-500 text-white border-emerald-500'
                              : 'border-border-light dark:border-border-dark text-text-mutedLight dark:text-text-mutedDark hover:text-brand-green'
                          }`}
                          title="Copy dua text"
                        >
                          {copiedId === item.id ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                        </button>

                        <button
                          onClick={() => removeDuaBookmark(item.id)}
                          className="p-1.5 rounded-lg border border-border-light dark:border-border-dark text-text-mutedLight dark:text-text-mutedDark hover:text-rose-500 hover:bg-black/5 dark:hover:bg-white/5 transition-colors"
                          title="Remove saved dua"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>

                    <div>
                      <Link to={`/duas/${item.slug}`} className="block group-hover:text-brand-green transition-colors">
                        <h3 className="text-base font-bold text-text-light dark:text-text-dark">
                          {item.titleEn}
                        </h3>
                        <p className="font-urdu text-sm text-brand-green dark:text-emerald-400 mt-0.5" dir="rtl">
                          {item.titleUr}
                        </p>
                        <p className="text-xs font-medium text-brand-gold italic mt-0.5">
                          {item.titleRomanUr}
                        </p>
                      </Link>
                    </div>

                    {/* Arabic vocalized card */}
                    <div className="p-3.5 rounded-xl bg-surfaceElevated-light dark:bg-surfaceElevated-dark border border-border-light/60 dark:border-border-dark/60 text-center" dir="rtl">
                      <p className="font-arabic text-base sm:text-lg text-text-light dark:text-text-dark leading-[2.4] line-clamp-3">
                        {item.arabic}
                      </p>
                    </div>

                    {/* Translation Preview */}
                    <p className="text-xs text-text-mutedLight dark:text-text-mutedDark italic line-clamp-2">
                      "{item.translationRomanUr || item.translationEn}"
                    </p>
                  </div>

                  <div className="mt-2 pt-3 border-t border-border-light dark:border-border-dark flex items-center justify-between text-xs">
                    <span className="text-[11px] text-text-mutedLight dark:text-text-mutedDark truncate max-w-[170px]">
                      {item.reference}
                    </span>
                    <Link
                      to={`/duas/${item.slug}`}
                      className="font-semibold text-brand-green dark:text-emerald-400 flex items-center gap-1 group-hover:translate-x-0.5 transition-transform"
                    >
                      <span>Read Dua</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="p-8 sm:p-12 text-center rounded-2xl border border-dashed border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark space-y-3">
              <div className="w-12 h-12 rounded-full bg-brand-green/10 text-brand-green dark:text-emerald-400 mx-auto flex items-center justify-center">
                <HeartHandshake className="w-6 h-6" />
              </div>
              <h3 className="text-base font-bold text-text-light dark:text-text-dark">
                No Duas Saved Yet
              </h3>
              <p className="text-xs sm:text-sm text-text-mutedLight dark:text-text-mutedDark max-w-sm mx-auto">
                While exploring authentic Islamic supplications, click the bookmark icon on any Dua card to save it here for quick daily access.
              </p>
              <div className="pt-2">
                <Link
                  to="/duas"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-brand-green text-white text-xs font-semibold shadow-sm"
                >
                  <HeartHandshake className="w-4 h-4" />
                  <span>Browse Authentic Duas</span>
                </Link>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Tab: Saved Guides */}
      {activeTab === 'guides' && (
        <div className="space-y-4">
          {guides.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {guides.map((g) => (
                <div
                  key={g.slug}
                  className="p-4 sm:p-5 rounded-2xl border border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark shadow-sm hover:border-brand-green transition-all flex flex-col justify-between group"
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[11px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-md bg-brand-green/10 text-brand-green dark:text-emerald-400">
                        {g.type.replace('-', ' ')}
                      </span>
                      <button
                        onClick={() => removeGuideBookmark(g.slug)}
                        className="p-1 rounded-lg text-text-mutedLight dark:text-text-mutedDark hover:text-rose-500 hover:bg-black/5 dark:hover:bg-white/5 transition-colors"
                        title="Remove guide bookmark"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                    <h3 className="text-sm sm:text-base font-bold text-text-light dark:text-text-dark">
                      {g.titleEn}
                    </h3>
                    <p className="font-urdu text-sm text-brand-green dark:text-emerald-400 leading-[2.4]" dir="rtl">
                      {g.titleUr}
                    </p>
                  </div>
                  <div className="pt-3 mt-3 border-t border-border-light dark:border-border-dark flex justify-end">
                    <Link
                      to={`/guides/${g.slug}`}
                      className="inline-flex items-center gap-1 text-xs font-bold text-brand-green dark:text-emerald-400 hover:underline"
                    >
                      <span>Open Guide</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="p-8 sm:p-12 text-center rounded-2xl border border-dashed border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark space-y-3">
              <div className="w-12 h-12 rounded-full bg-brand-green/10 text-brand-green dark:text-emerald-400 mx-auto flex items-center justify-center">
                <BookOpen className="w-6 h-6" />
              </div>
              <h3 className="text-base font-bold text-text-light dark:text-text-dark">
                No Guides Saved Yet
              </h3>
              <p className="text-xs sm:text-sm text-text-mutedLight dark:text-text-mutedDark max-w-sm mx-auto">
                Click the bookmark button on any Sunnat Guide to save it here for quick offline access.
              </p>
              <div className="pt-2">
                <Link
                  to="/guides"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-brand-green text-white text-xs font-semibold shadow-sm"
                >
                  <span>Browse Sunnat Guides</span>
                </Link>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Tab: My Notes & Collections */}
      {activeTab === 'notes' && (
        <div className="space-y-5">
          {/* Collections / Groups Filter Bar */}
          <div className="p-3.5 rounded-2xl border border-border-light dark:border-border-dark bg-surfaceElevated-light/50 dark:bg-surfaceElevated-dark/50 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-1.5 text-xs font-bold text-text-mutedLight dark:text-text-mutedDark">
                <Folder className="w-3.5 h-3.5 text-brand-green dark:text-emerald-400" />
                <span>Note Collections / Groups</span>
              </div>
              <button
                type="button"
                onClick={() => setShowNewCollectionInput(!showNewCollectionInput)}
                className="inline-flex items-center gap-1 text-xs font-bold text-brand-green dark:text-emerald-400 hover:underline"
              >
                <FolderPlus className="w-3.5 h-3.5" />
                <span>+ New Group</span>
              </button>
            </div>

            {showNewCollectionInput && (
              <form onSubmit={handleCreateCollection} className="flex items-center gap-2">
                <input
                  type="text"
                  value={newCollectionName}
                  onChange={(e) => setNewCollectionName(e.target.value)}
                  placeholder="Enter group name (e.g. Ramadan Reflections)..."
                  className="flex-1 px-3 py-1.5 rounded-xl border border-brand-green bg-surface-light dark:bg-surface-dark text-xs text-text-light dark:text-text-dark focus:outline-none"
                />
                <button
                  type="submit"
                  className="px-3.5 py-1.5 rounded-xl bg-brand-green text-white text-xs font-bold hover:bg-brand-greenHover"
                >
                  Create
                </button>
              </form>
            )}

            <div className="flex items-center gap-2 flex-wrap">
              <button
                type="button"
                onClick={() => setSelectedCollection('all')}
                className={`px-3 py-1.5 rounded-full text-xs font-bold border transition-all ${
                  selectedCollection === 'all'
                    ? 'bg-brand-green text-white border-brand-green'
                    : 'border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark text-text-mutedLight dark:text-text-mutedDark hover:border-brand-green/50'
                }`}
              >
                All Notes ({notes.length})
              </button>

              {collections.map((col) => {
                const count = notes.filter((n) => n.collection === col).length;
                const active = selectedCollection === col;
                return (
                  <div key={col} className="inline-flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => setSelectedCollection(col)}
                      className={`px-3 py-1.5 rounded-full text-xs font-bold border transition-all ${
                        active
                          ? 'bg-brand-green text-white border-brand-green'
                          : 'border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark text-text-mutedLight dark:text-text-mutedDark hover:border-brand-green/50'
                      }`}
                    >
                      📁 {col} ({count})
                    </button>
                    {col !== 'General' && (
                      <button
                        type="button"
                        onClick={() => {
                          if (window.confirm(`Delete group "${col}"? Notes inside will move to General.`)) {
                            deleteCollection(col);
                            if (selectedCollection === col) setSelectedCollection('all');
                          }
                        }}
                        className="p-1 text-text-mutedLight hover:text-rose-500"
                        title={`Delete group ${col}`}
                      >
                        <Trash2 className="w-3 h-3" />
                      </button>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Search + Source Type + Tag Filters */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5 pt-2 border-t border-border-light/60 dark:border-border-dark/60">
              <div className="relative">
                <Search className="w-3.5 h-3.5 text-text-mutedLight absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={noteSearch}
                  onChange={(e) => setNoteSearch(e.target.value)}
                  placeholder="Search notes & pointers..."
                  className="w-full pl-8 pr-3 py-1.5 rounded-xl border border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark text-xs text-text-light dark:text-text-dark focus:outline-none focus:border-brand-green"
                />
              </div>

              <select
                value={noteTargetFilter}
                onChange={(e) => setNoteTargetFilter(e.target.value as 'all' | NoteTargetType)}
                className="px-3 py-1.5 rounded-xl border border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark text-xs text-text-light dark:text-text-dark focus:outline-none focus:border-brand-green"
              >
                <option value="all">All Sources (Quran, Topics, Ikhtilaf, Duas)</option>
                <option value="ayah">Quran Ayat Only</option>
                <option value="topic">Topics Only</option>
                <option value="ikhtilaf">Ikhtilaf Only</option>
                <option value="dua">Duas Only</option>
              </select>

              <select
                value={noteTagFilter}
                onChange={(e) => setNoteTagFilter(e.target.value as 'all' | NoteCategoryTag)}
                className="px-3 py-1.5 rounded-xl border border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark text-xs text-text-light dark:text-text-dark focus:outline-none focus:border-brand-green"
              >
                <option value="all">All Note Types</option>
                {(Object.keys(NOTE_TAG_META) as NoteCategoryTag[]).map((k) => (
                  <option key={k} value={k}>
                    {NOTE_TAG_META[k].label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Notes List */}
          {filteredNotes.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filteredNotes.map((n) => {
                const tagMeta = NOTE_TAG_META[n.tag || 'reflection'];
                const colorMeta = NOTE_COLOR_META[n.color || 'gold'];
                return (
                  <div
                    key={n.id}
                    className={`p-4 sm:p-5 rounded-2xl border border-l-4 ${colorMeta.border} border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark shadow-sm space-y-3 flex flex-col justify-between`}
                  >
                    <div className="space-y-2.5">
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex items-center gap-1.5 flex-wrap">
                          {n.pinned && (
                            <span className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded-md bg-brand-gold/20 text-brand-gold text-[10px] font-bold">
                              <Pin className="w-2.5 h-2.5 fill-current" />
                              <span>Pinned</span>
                            </span>
                          )}
                          <span className="px-2 py-0.5 rounded-md text-[10px] font-bold uppercase bg-black/5 dark:bg-white/10 text-text-mutedLight dark:text-text-mutedDark">
                            {n.targetType}
                          </span>
                          <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold border ${tagMeta.badge}`}>
                            {tagMeta.label}
                          </span>
                        </div>

                        <div className="flex items-center gap-1 shrink-0">
                          <button
                            type="button"
                            onClick={() => togglePinNote(n.id)}
                            className={`p-1.5 rounded-lg border transition-colors ${
                              n.pinned
                                ? 'bg-brand-gold/20 border-brand-gold/40 text-brand-gold'
                                : 'border-border-light dark:border-border-dark text-text-mutedLight hover:text-brand-gold'
                            }`}
                            title={n.pinned ? 'Unpin' : 'Pin'}
                          >
                            <Pin className="w-3.5 h-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => setEditingNote(n)}
                            className="p-1.5 rounded-lg border border-border-light dark:border-border-dark text-text-mutedLight hover:text-brand-green dark:hover:text-emerald-400"
                            title="Edit note"
                          >
                            <Edit3 className="w-3.5 h-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => deleteNote(n.id)}
                            className="p-1.5 rounded-lg border border-border-light dark:border-border-dark text-text-mutedLight hover:text-rose-500"
                            title="Delete note"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>

                      <div>
                        <h3 className="text-sm sm:text-base font-bold text-text-light dark:text-text-dark">
                          {n.title}
                        </h3>
                        <p className="text-[11px] font-semibold text-brand-green dark:text-emerald-400">
                          {n.targetTitle}
                        </p>
                      </div>

                      {n.body && (
                        <p className="text-xs text-text-light dark:text-text-dark whitespace-pre-line leading-relaxed">
                          {n.body}
                        </p>
                      )}

                      {n.pointers && n.pointers.length > 0 && (
                        <ul className="space-y-1 pt-1">
                          {n.pointers.map((ptr, idx) => (
                            <li
                              key={idx}
                              className="flex items-start gap-2 text-xs text-text-light dark:text-text-dark"
                            >
                              <span className={`w-1.5 h-1.5 rounded-full mt-1.5 shrink-0 ${colorMeta.dot}`} />
                              <span>{ptr}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>

                    <div className="pt-3 border-t border-border-light dark:border-border-dark flex items-center justify-between gap-2 flex-wrap">
                      <select
                        value={n.collection}
                        onChange={(e) => moveNoteToCollection(n.id, e.target.value)}
                        className="px-2 py-1 rounded-lg border border-border-light dark:border-border-dark bg-surfaceElevated-light dark:bg-surfaceElevated-dark text-[11px] font-semibold text-text-mutedLight dark:text-text-mutedDark focus:outline-none"
                        title="Move note to another group"
                      >
                        {collections.map((col) => (
                          <option key={col} value={col}>
                            📁 {col}
                          </option>
                        ))}
                      </select>

                      <Link
                        to={n.targetRoute}
                        className="inline-flex items-center gap-1 text-xs font-bold text-brand-green dark:text-emerald-400 hover:underline"
                      >
                        <span>Open Source</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="p-8 sm:p-12 text-center rounded-2xl border border-dashed border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark space-y-3">
              <div className="w-12 h-12 rounded-full bg-brand-green/10 text-brand-green dark:text-emerald-400 mx-auto flex items-center justify-center">
                <StickyNote className="w-6 h-6" />
              </div>
              <h3 className="text-base font-bold text-text-light dark:text-text-dark">
                No Notes Found
              </h3>
              <p className="text-xs sm:text-sm text-text-mutedLight dark:text-text-mutedDark max-w-md mx-auto">
                Quran ki kisi bhi Ayah, Topic, Ikhtilaf ya Dua par Note icon click karein aur apne pointers, tadabbur aur study notes groups mein save karein.
              </p>
              <div className="pt-2 flex items-center justify-center gap-2 flex-wrap">
                <Link
                  to="/quran"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-brand-green text-white text-xs font-semibold shadow-sm"
                >
                  <BookOpen className="w-4 h-4" />
                  <span>Explore Quran</span>
                </Link>
                <Link
                  to="/topics"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-border-light dark:border-border-dark text-xs font-semibold text-text-light dark:text-text-dark hover:border-brand-green"
                >
                  <Compass className="w-4 h-4" />
                  <span>Explore Topics</span>
                </Link>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Edit Note Modal from Bookmarks */}
      {editingNote && (
        <NoteModal
          isOpen={!!editingNote}
          onClose={() => setEditingNote(null)}
          targetType={editingNote.targetType}
          targetId={editingNote.targetId}
          targetTitle={editingNote.targetTitle}
          targetSubtitle={editingNote.targetSubtitle}
          targetRoute={editingNote.targetRoute}
          initialEditNoteId={editingNote.id}
        />
      )}
    </div>
  );
};
