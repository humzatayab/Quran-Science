import React, { useState, useEffect } from 'react';
import { X, Folder, FolderPlus, Check, Trash2, Bookmark } from 'lucide-react';
import { useBookmarks } from '../hooks/useBookmarks';

export interface AyahFolderModalProps {
  isOpen: boolean;
  onClose: () => void;
  ayah: {
    surah: number;
    ayah: number;
    surahName: string;
    arabic: string;
    translationEn: string;
    translationUr: string;
    topicSlug?: string;
    topicTitle?: string;
  } | null;
}

export const AyahFolderModal: React.FC<AyahFolderModalProps> = ({ isOpen, onClose, ayah }) => {
  const {
    folders,
    ayat,
    createFolder,
    addAyahBookmark,
    removeAyahBookmark,
    isAyahBookmarked,
    getAyahBookmark,
  } = useBookmarks();

  const [selectedFolder, setSelectedFolder] = useState<string>('General');
  const [newFolderName, setNewFolderName] = useState('');
  const [showNewFolderInput, setShowNewFolderInput] = useState(false);

  // Sync selected folder with existing saved bookmark if present
  useEffect(() => {
    if (ayah && isOpen) {
      const existing = getAyahBookmark(ayah.surah, ayah.ayah);
      if (existing?.folder) {
        setSelectedFolder(existing.folder);
      } else {
        setSelectedFolder('General');
      }
      setShowNewFolderInput(false);
      setNewFolderName('');
    }
  }, [ayah, isOpen, getAyahBookmark]);

  if (!isOpen || !ayah) return null;

  const isBookmarked = isAyahBookmarked(ayah.surah, ayah.ayah);

  const handleCreateFolder = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = newFolderName.trim();
    if (!trimmed) return;
    createFolder(trimmed);
    setSelectedFolder(trimmed);
    setNewFolderName('');
    setShowNewFolderInput(false);
  };

  const handleSave = () => {
    addAyahBookmark({
      id: `${ayah.surah}:${ayah.ayah}`,
      surah: ayah.surah,
      ayah: ayah.ayah,
      surahName: ayah.surahName,
      arabic: ayah.arabic,
      translationEn: ayah.translationEn,
      translationUr: ayah.translationUr,
      topicSlug: ayah.topicSlug,
      topicTitle: ayah.topicTitle,
      folder: selectedFolder || 'General',
      savedAt: Date.now(),
    });
    onClose();
  };

  const handleRemove = () => {
    removeAyahBookmark(ayah.surah, ayah.ayah);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-in fade-in duration-200">
      <div
        className="w-full max-w-md rounded-3xl bg-surface-light dark:bg-surface-dark border border-border-light dark:border-border-dark shadow-2xl overflow-hidden flex flex-col max-h-[90vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="p-5 border-b border-border-light dark:border-border-dark flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-brand-green/10 text-brand-green dark:text-emerald-400 flex items-center justify-center">
              <Bookmark className="w-5 h-5 fill-current" />
            </div>
            <div>
              <h3 className="text-base font-bold text-text-light dark:text-text-dark">
                Save to Bookmark Folder
              </h3>
              <p className="text-xs text-text-mutedLight dark:text-text-mutedDark">
                Surah {ayah.surah}:{ayah.ayah} ({ayah.surahName})
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-xl text-text-mutedLight dark:text-text-mutedDark hover:text-text-light hover:bg-black/5 dark:hover:bg-white/5 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-5 space-y-4 overflow-y-auto">
          {/* Brief Ayah Preview */}
          <div className="p-3.5 rounded-xl bg-surfaceElevated-light dark:bg-surfaceElevated-dark border border-border-light dark:border-border-dark space-y-1.5">
            <p className="font-arabic text-sm text-text-light dark:text-text-dark text-right line-clamp-2 leading-relaxed" dir="rtl">
              {ayah.arabic}
            </p>
            <p className="text-xs text-text-mutedLight dark:text-text-mutedDark italic line-clamp-1">
              "{ayah.translationEn}"
            </p>
          </div>

          {/* Folder Selection Header */}
          <div className="flex items-center justify-between pt-1">
            <span className="text-xs font-bold uppercase tracking-wider text-text-mutedLight dark:text-text-mutedDark">
              Select Folder (فولڈر منتخب کریں)
            </span>
            {!showNewFolderInput && (
              <button
                type="button"
                onClick={() => setShowNewFolderInput(true)}
                className="inline-flex items-center gap-1 text-xs font-semibold text-brand-green dark:text-emerald-400 hover:underline"
              >
                <FolderPlus className="w-3.5 h-3.5" />
                <span>+ New Folder</span>
              </button>
            )}
          </div>

          {/* New Folder Inline Form */}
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
                  placeholder="e.g. My Duas, Deep Study, Memorization..."
                  className="flex-1 px-3 py-1.5 rounded-lg border border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark text-xs text-text-light dark:text-text-dark focus:outline-none focus:border-brand-green"
                  autoFocus
                />
                <button
                  type="submit"
                  disabled={!newFolderName.trim()}
                  className="px-3 py-1.5 rounded-lg bg-brand-green text-white text-xs font-semibold disabled:opacity-40 hover:bg-brand-greenHover transition-colors"
                >
                  Create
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

          {/* Folders List */}
          <div className="space-y-1.5 max-h-56 overflow-y-auto pr-1">
            {folders.map((folder) => {
              const isSelected = selectedFolder === folder;
              const countInFolder = ayat.filter((a) => (a.folder || 'General') === folder).length;

              return (
                <button
                  key={folder}
                  type="button"
                  onClick={() => setSelectedFolder(folder)}
                  className={`w-full p-2.5 rounded-xl border text-left flex items-center justify-between transition-all ${
                    isSelected
                      ? 'border-brand-green bg-brand-green/10 text-brand-green dark:text-emerald-400 font-semibold'
                      : 'border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark hover:border-brand-green/40 text-text-light dark:text-text-dark'
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <Folder className={`w-4 h-4 ${isSelected ? 'text-brand-green dark:text-emerald-400' : 'text-brand-gold'}`} />
                    <span className="text-xs sm:text-sm">{folder}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-[11px] px-2 py-0.5 rounded-md bg-black/5 dark:bg-white/5 text-text-mutedLight dark:text-text-mutedDark">
                      {countInFolder} saved
                    </span>
                    {isSelected && <Check className="w-4 h-4 text-brand-green dark:text-emerald-400" />}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Modal Footer Actions */}
        <div className="p-4 border-t border-border-light dark:border-border-dark bg-surfaceElevated-light/50 dark:bg-surfaceElevated-dark/50 flex items-center justify-between gap-2">
          {isBookmarked ? (
            <button
              type="button"
              onClick={handleRemove}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-rose-200 dark:border-rose-900/50 text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/30 text-xs font-semibold transition-colors"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>Remove</span>
            </button>
          ) : (
            <div />
          )}

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl border border-border-light dark:border-border-dark text-xs font-semibold text-text-mutedLight dark:text-text-mutedDark hover:text-text-light transition-colors"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={handleSave}
              className="px-5 py-2 rounded-xl bg-brand-green hover:bg-brand-greenHover text-white text-xs font-semibold shadow-sm transition-all flex items-center gap-1.5"
            >
              <Check className="w-3.5 h-3.5" />
              <span>Save to {selectedFolder}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
