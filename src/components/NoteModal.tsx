import React, { useState, useEffect } from 'react';
import {
  X,
  StickyNote,
  Plus,
  Trash2,
  Pin,
  Edit3,
  FolderPlus,
  ListChecks,
  Check,
  Sparkles,
} from 'lucide-react';
import {
  useNotes,
  NoteTargetType,
  NoteCategoryTag,
  NoteColor,
  StudyNote,
  NOTE_TAG_META,
  NOTE_COLOR_META,
} from '../hooks/useNotes';

interface NoteModalProps {
  isOpen: boolean;
  onClose: () => void;
  targetType: NoteTargetType;
  targetId: string;
  targetTitle: string;
  targetSubtitle?: string;
  targetRoute: string;
  initialEditNoteId?: string | null;
}

export const NoteModal: React.FC<NoteModalProps> = ({
  isOpen,
  onClose,
  targetType,
  targetId,
  targetTitle,
  targetSubtitle,
  targetRoute,
  initialEditNoteId = null,
}) => {
  const {
    notes,
    collections,
    addNote,
    updateNote,
    deleteNote,
    togglePinNote,
    createCollection,
  } = useNotes();

  const targetNotes = notes
    .filter((n) => n.targetType === targetType && n.targetId === targetId)
    .sort((a, b) => Number(b.pinned) - Number(a.pinned) || b.updatedAt - a.updatedAt);

  const [editingId, setEditingId] = useState<string | null>(initialEditNoteId);
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [pointers, setPointers] = useState<string[]>([]);
  const [pointerInput, setPointerInput] = useState('');
  const [collection, setCollection] = useState('General');
  const [tag, setTag] = useState<NoteCategoryTag>('reflection');
  const [color, setColor] = useState<NoteColor>('gold');
  const [pinned, setPinned] = useState(false);

  const [showNewCol, setShowNewCol] = useState(false);
  const [newColName, setNewColName] = useState('');
  const [savedFlash, setSavedFlash] = useState(false);

  const resetForm = () => {
    setEditingId(null);
    setTitle('');
    setBody('');
    setPointers([]);
    setPointerInput('');
    setCollection(collections[0] || 'General');
    setTag('reflection');
    setColor('gold');
    setPinned(false);
  };

  useEffect(() => {
    if (!isOpen) return;
    if (initialEditNoteId) {
      const found = notes.find((n) => n.id === initialEditNoteId);
      if (found) {
        setEditingId(found.id);
        setTitle(found.title);
        setBody(found.body);
        setPointers(found.pointers || []);
        setCollection(found.collection || 'General');
        setTag(found.tag || 'reflection');
        setColor(found.color || 'gold');
        setPinned(!!found.pinned);
        return;
      }
    }
    resetForm();
  }, [isOpen, targetId, initialEditNoteId]);

  if (!isOpen) return null;

  const startEdit = (n: StudyNote) => {
    setEditingId(n.id);
    setTitle(n.title);
    setBody(n.body);
    setPointers(n.pointers || []);
    setPointerInput('');
    setCollection(n.collection || 'General');
    setTag(n.tag || 'reflection');
    setColor(n.color || 'gold');
    setPinned(!!n.pinned);
  };

  const handleAddPointer = () => {
    const trimmed = pointerInput.trim();
    if (!trimmed) return;
    setPointers((prev) => [...prev, trimmed]);
    setPointerInput('');
  };

  const handleRemovePointer = (idx: number) => {
    setPointers((prev) => prev.filter((_, i) => i !== idx));
  };

  const handleCreateCollection = () => {
    const trimmed = newColName.trim();
    if (!trimmed) return;
    createCollection(trimmed);
    setCollection(trimmed);
    setNewColName('');
    setShowNewCol(false);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    const pendingPointers = pointerInput.trim()
      ? [...pointers, pointerInput.trim()]
      : pointers;

    if (!title.trim() && !body.trim() && pendingPointers.length === 0) {
      return;
    }

    if (editingId) {
      updateNote(editingId, {
        title: title.trim() || `${NOTE_TAG_META[tag].label} Note`,
        body: body.trim(),
        pointers: pendingPointers,
        collection,
        tag,
        color,
        pinned,
      });
    } else {
      addNote({
        targetType,
        targetId,
        targetTitle,
        targetSubtitle,
        targetRoute,
        collection,
        tag,
        color,
        title: title.trim() || `${NOTE_TAG_META[tag].label} Note`,
        body: body.trim(),
        pointers: pendingPointers,
        pinned,
      });
    }

    resetForm();
    setSavedFlash(true);
    setTimeout(() => setSavedFlash(false), 1800);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/75 backdrop-blur-sm animate-in fade-in duration-150"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl max-h-[90vh] flex flex-col rounded-3xl border border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div
          className="flex items-start justify-between gap-3 px-5 py-4 border-b border-border-light dark:border-border-dark"
          style={{ backgroundColor: 'var(--color-surface-elevated)' }}
        >
          <div className="min-w-0 space-y-0.5">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-brand-green dark:text-emerald-400">
              <StickyNote className="w-4 h-4 shrink-0" />
              <span>Study Notes &amp; Pointers ({targetNotes.length})</span>
            </div>
            <h2 className="text-sm sm:text-base font-extrabold text-text-light dark:text-text-dark truncate">
              {targetTitle}
            </h2>
            {targetSubtitle && (
              <p className="text-xs text-text-mutedLight dark:text-text-mutedDark truncate" dir="auto">
                {targetSubtitle}
              </p>
            )}
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-xl border border-border-light dark:border-border-dark text-text-mutedLight dark:text-text-mutedDark hover:text-text-light dark:hover:text-text-dark hover:bg-black/5 dark:hover:bg-white/5 transition-colors shrink-0"
            aria-label="Close notes modal"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Scrollable Body */}
        <div className="flex-1 overflow-y-auto p-5 space-y-5">
          {/* Existing Notes List for this target */}
          {targetNotes.length > 0 && (
            <div className="space-y-2.5">
              <div className="flex items-center justify-between text-xs font-bold text-text-mutedLight dark:text-text-mutedDark">
                <span>Saved Notes on This Item ({targetNotes.length})</span>
                {editingId && (
                  <button
                    type="button"
                    onClick={resetForm}
                    className="text-brand-green dark:text-emerald-400 hover:underline"
                  >
                    + Write New Note Instead
                  </button>
                )}
              </div>

              <div className="space-y-2.5 max-h-56 overflow-y-auto pr-1">
                {targetNotes.map((n) => {
                  const tagMeta = NOTE_TAG_META[n.tag || 'reflection'];
                  const colorMeta = NOTE_COLOR_META[n.color || 'gold'];
                  return (
                    <div
                      key={n.id}
                      className={`p-3.5 rounded-2xl border border-l-4 ${colorMeta.border} border-border-light dark:border-border-dark bg-surfaceElevated-light/60 dark:bg-surfaceElevated-dark/60 space-y-2`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0 space-y-1">
                          <div className="flex items-center gap-1.5 flex-wrap">
                            {n.pinned && (
                              <span className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded-md bg-brand-gold/20 text-brand-gold text-[10px] font-bold">
                                <Pin className="w-2.5 h-2.5 fill-current" />
                                <span>Pinned</span>
                              </span>
                            )}
                            <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold border ${tagMeta.badge}`}>
                              {tagMeta.label}
                            </span>
                            <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-black/5 dark:bg-white/10 text-text-mutedLight dark:text-text-mutedDark">
                              📁 {n.collection}
                            </span>
                          </div>
                          <h4 className="text-xs sm:text-sm font-bold text-text-light dark:text-text-dark">
                            {n.title}
                          </h4>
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
                            title={n.pinned ? 'Unpin' : 'Pin note'}
                          >
                            <Pin className="w-3.5 h-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => startEdit(n)}
                            className="p-1.5 rounded-lg border border-border-light dark:border-border-dark text-text-mutedLight hover:text-brand-green dark:hover:text-emerald-400 transition-colors"
                            title="Edit note"
                          >
                            <Edit3 className="w-3.5 h-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => deleteNote(n.id)}
                            className="p-1.5 rounded-lg border border-border-light dark:border-border-dark text-text-mutedLight hover:text-rose-500 transition-colors"
                            title="Delete note"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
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
                  );
                })}
              </div>
            </div>
          )}

          {/* Add / Edit Note Form */}
          <form onSubmit={handleSave} className="space-y-4 pt-2 border-t border-border-light dark:border-border-dark">
            <div className="flex items-center justify-between">
              <h3 className="text-xs sm:text-sm font-extrabold text-text-light dark:text-text-dark flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-brand-gold" />
                <span>{editingId ? 'Edit Selected Note' : 'Add a New Note'}</span>
              </h3>

              {savedFlash && (
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 text-[11px] font-bold">
                  <Check className="w-3 h-3" />
                  <span>Saved locally!</span>
                </span>
              )}
            </div>

            {/* Title + Collection Row */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 items-end">
              <div className="space-y-1.5">
                <div className="flex items-center justify-between min-h-[20px]">
                  <label className="text-[11px] font-bold text-text-mutedLight dark:text-text-mutedDark">
                    Note Title (Optional)
                  </label>
                </div>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g. Key Tafsir Point / Reminder..."
                  className="w-full h-10 px-3 rounded-xl border border-border-light dark:border-border-dark bg-surfaceElevated-light dark:bg-surfaceElevated-dark text-xs sm:text-sm text-text-light dark:text-text-dark focus:outline-none focus:border-brand-green"
                />
              </div>

              <div className="space-y-1.5">
                <div className="flex items-center justify-between min-h-[20px]">
                  <label className="text-[11px] font-bold text-text-mutedLight dark:text-text-mutedDark">
                    Collection / Group
                  </label>
                  <button
                    type="button"
                    onClick={() => setShowNewCol(!showNewCol)}
                    className="inline-flex items-center gap-1 text-[11px] font-bold text-brand-green dark:text-emerald-400 hover:underline"
                  >
                    <FolderPlus className="w-3 h-3" />
                    <span>+ New Group</span>
                  </button>
                </div>

                {showNewCol ? (
                  <div className="flex items-center gap-1.5 h-10">
                    <input
                      type="text"
                      value={newColName}
                      onChange={(e) => setNewColName(e.target.value)}
                      placeholder="Group name (e.g. Ramadan)"
                      className="flex-1 h-10 px-3 rounded-xl border border-brand-green bg-surfaceElevated-light dark:bg-surfaceElevated-dark text-xs text-text-light dark:text-text-dark focus:outline-none"
                    />
                    <button
                      type="button"
                      onClick={handleCreateCollection}
                      className="h-10 px-3.5 rounded-xl bg-brand-green text-white text-xs font-bold hover:bg-brand-greenHover"
                    >
                      Add
                    </button>
                  </div>
                ) : (
                  <select
                    value={collection}
                    onChange={(e) => setCollection(e.target.value)}
                    className="w-full h-10 px-3 rounded-xl border border-border-light dark:border-border-dark bg-surfaceElevated-light dark:bg-surfaceElevated-dark text-xs sm:text-sm text-text-light dark:text-text-dark focus:outline-none focus:border-brand-green"
                  >
                    {collections.map((col) => (
                      <option key={col} value={col}>
                        {col}
                      </option>
                    ))}
                  </select>
                )}
              </div>
            </div>

            {/* Note Tag Pills */}
            <div className="space-y-1.5">
              <label className="text-[11px] font-bold text-text-mutedLight dark:text-text-mutedDark">
                Note Type / Tag
              </label>
              <div className="flex flex-wrap gap-1.5">
                {(Object.keys(NOTE_TAG_META) as NoteCategoryTag[]).map((k) => {
                  const active = tag === k;
                  return (
                    <button
                      key={k}
                      type="button"
                      onClick={() => setTag(k)}
                      className={`px-2.5 py-1 rounded-full text-[11px] font-bold border transition-all ${
                        active
                          ? 'bg-brand-green text-white border-brand-green shadow-xs'
                          : 'border-border-light dark:border-border-dark bg-surfaceElevated-light dark:bg-surfaceElevated-dark text-text-mutedLight dark:text-text-mutedDark hover:border-brand-green/50'
                      }`}
                    >
                      {NOTE_TAG_META[k].label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Main Note Body */}
            <div className="space-y-1">
              <label className="text-[11px] font-bold text-text-mutedLight dark:text-text-mutedDark">
                Detailed Note / Reflection
              </label>
              <textarea
                rows={3}
                value={body}
                onChange={(e) => setBody(e.target.value)}
                placeholder="Apna note, tadabbur, ya samjhi hui baat yahan likhein..."
                className="w-full px-3.5 py-2.5 rounded-xl border border-border-light dark:border-border-dark bg-surfaceElevated-light dark:bg-surfaceElevated-dark text-xs sm:text-sm text-text-light dark:text-text-dark focus:outline-none focus:border-brand-green resize-y"
              />
            </div>

            {/* Bullet Pointers Builder */}
            <div className="space-y-2">
              <label className="text-[11px] font-bold text-text-mutedLight dark:text-text-mutedDark flex items-center gap-1.5">
                <ListChecks className="w-3.5 h-3.5 text-brand-green dark:text-emerald-400" />
                <span>Bullet Pointers (Key Takeaways)</span>
              </label>

              {pointers.length > 0 && (
                <ul className="space-y-1.5">
                  {pointers.map((ptr, idx) => (
                    <li
                      key={idx}
                      className="flex items-center justify-between gap-2 px-3 py-1.5 rounded-xl bg-surfaceElevated-light dark:bg-surfaceElevated-dark border border-border-light dark:border-border-dark text-xs text-text-light dark:text-text-dark"
                    >
                      <span className="flex items-center gap-2 min-w-0">
                        <span className="w-1.5 h-1.5 rounded-full bg-brand-gold shrink-0" />
                        <span className="truncate">{ptr}</span>
                      </span>
                      <button
                        type="button"
                        onClick={() => handleRemovePointer(idx)}
                        className="text-text-mutedLight hover:text-rose-500 shrink-0"
                        aria-label="Remove pointer"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    </li>
                  ))}
                </ul>
              )}

              <div className="flex items-center gap-2">
                <input
                  type="text"
                  value={pointerInput}
                  onChange={(e) => setPointerInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      e.preventDefault();
                      handleAddPointer();
                    }
                  }}
                  placeholder="Type a bullet pointer and press + Add..."
                  className="flex-1 px-3 py-2 rounded-xl border border-border-light dark:border-border-dark bg-surfaceElevated-light dark:bg-surfaceElevated-dark text-xs text-text-light dark:text-text-dark focus:outline-none focus:border-brand-green"
                />
                <button
                  type="button"
                  onClick={handleAddPointer}
                  className="inline-flex items-center gap-1 px-3 py-2 rounded-xl border border-brand-green/40 bg-brand-green/10 text-brand-green dark:text-emerald-400 text-xs font-bold hover:bg-brand-green/20 transition-colors shrink-0"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add Pointer</span>
                </button>
              </div>
            </div>

            {/* Color Marker + Pin + Submit */}
            <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
              <div className="flex items-center gap-3.5 flex-wrap">
                <div className="flex items-center gap-2">
                  <span className="text-[11px] font-bold text-text-mutedLight dark:text-text-mutedDark">
                    Color:
                  </span>
                  {(Object.keys(NOTE_COLOR_META) as NoteColor[]).map((c) => (
                    <button
                      key={c}
                      type="button"
                      onClick={() => setColor(c)}
                      title={NOTE_COLOR_META[c].label}
                      className={`w-5 h-5 rounded-full ${NOTE_COLOR_META[c].dot} transition-transform ${
                        color === c
                          ? 'ring-2 ring-offset-2 ring-offset-[var(--color-surface)] ring-brand-green scale-110'
                          : 'opacity-70 hover:opacity-100'
                      }`}
                    />
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() => setPinned(!pinned)}
                  aria-pressed={pinned}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-bold transition-all ${
                    pinned
                      ? 'bg-brand-gold/15 border-brand-gold/50 text-brand-gold shadow-xs'
                      : 'border-border-light dark:border-border-dark bg-surfaceElevated-light dark:bg-surfaceElevated-dark text-text-mutedLight dark:text-text-mutedDark hover:border-brand-gold/40 hover:text-brand-gold'
                  }`}
                >
                  <Pin className={`w-3.5 h-3.5 ${pinned ? 'fill-current' : ''}`} />
                  <span>{pinned ? 'Pinned' : 'Pin Note'}</span>
                </button>
              </div>

              <div className="flex items-center gap-2">
                {editingId && (
                  <button
                    type="button"
                    onClick={resetForm}
                    className="px-3.5 py-2 rounded-xl border border-border-light dark:border-border-dark text-xs font-bold text-text-mutedLight dark:text-text-mutedDark hover:text-text-light"
                  >
                    Cancel Edit
                  </button>
                )}
                <button
                  type="submit"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-brand-green text-white text-xs font-bold hover:bg-brand-greenHover shadow-sm transition-all"
                >
                  <Check className="w-3.5 h-3.5" />
                  <span>{editingId ? 'Update Note' : 'Save Note'}</span>
                </button>
              </div>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};
