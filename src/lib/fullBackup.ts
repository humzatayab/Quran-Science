import { useBookmarks } from '../hooks/useBookmarks';
import { exportPathProgressBackup, importPathProgressBackup } from '../hooks/usePathProgress';
import { exportUserProfileBackup, importUserProfileBackup } from '../hooks/useUserProfile';
import { exportStudyStatusBackup, importStudyStatusBackup } from '../hooks/useStudyStatus';
import { exportNotesBackup, importNotesBackup } from '../hooks/useNotes';

const LAST_READ_KEY = 'quran_last_read_v1';
const QUIZ_SCORES_KEY = 'aafaq_quiz_scores_v1';
const SETTINGS_KEY = 'aafaq_settings_v3';

function safeReadJson(key: string): unknown {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function exportFullAafaqBackup(): string {
  const bookmarksState = useBookmarks.getState();

  const backup = {
    backupType: 'aafaq-full-backup',
    version: '3.1.0',
    exportedAt: new Date().toISOString(),
    bookmarks: {
      topics: bookmarksState.topics,
      ayat: bookmarksState.ayat,
      duas: bookmarksState.duas,
      folders: bookmarksState.folders,
    },
    pathProgress: exportPathProgressBackup(),
    userProfile: exportUserProfileBackup(),
    studyStatus: exportStudyStatusBackup(),
    notesData: exportNotesBackup(),
    quranLastRead: safeReadJson(LAST_READ_KEY),
    quizScores: safeReadJson(QUIZ_SCORES_KEY),
    settings: safeReadJson(SETTINGS_KEY),
  };

  return JSON.stringify(backup, null, 2);
}

export function importFullAafaqBackup(jsonStr: string): boolean {
  try {
    const data = JSON.parse(jsonStr);
    if (!data || typeof data !== 'object') return false;

    let restoredAnything = false;

    // 1. Restore Bookmarks (supports both full-backup format and legacy bookmarks-only format)
    const bookmarksPayload = data.bookmarks || (Array.isArray(data.topics) && Array.isArray(data.ayat) ? data : null);
    if (bookmarksPayload) {
      const ok = useBookmarks.getState().importBookmarksJson(JSON.stringify(bookmarksPayload));
      if (ok) restoredAnything = true;
    }

    // 2. Restore Learning Path Progress & Last Seen
    if (data.pathProgress) {
      importPathProgressBackup(data.pathProgress);
      restoredAnything = true;
    }

    // 3. Restore User Profile (Name, Avatar, DOB, Assessment)
    if (data.userProfile) {
      importUserProfileBackup(data.userProfile);
      restoredAnything = true;
    }

    // 3.5. Restore Study Status (Read cards + Recently Viewed)
    if (data.studyStatus) {
      importStudyStatusBackup(data.studyStatus);
      restoredAnything = true;
    }

    // 3.6. Restore Study Notes & Collections
    if (data.notesData) {
      importNotesBackup(data.notesData);
      restoredAnything = true;
    }

    // 4. Restore Quran Last Read
    if (data.quranLastRead && typeof data.quranLastRead === 'object') {
      localStorage.setItem(LAST_READ_KEY, JSON.stringify(data.quranLastRead));
      restoredAnything = true;
    }

    // 5. Restore Quiz Scores
    if (data.quizScores && typeof data.quizScores === 'object') {
      const existing = (safeReadJson(QUIZ_SCORES_KEY) as Record<string, unknown>) || {};
      localStorage.setItem(QUIZ_SCORES_KEY, JSON.stringify({ ...existing, ...data.quizScores }));
      restoredAnything = true;
    }

    // 6. Restore Settings
    if (data.settings && typeof data.settings === 'object') {
      localStorage.setItem(SETTINGS_KEY, JSON.stringify(data.settings));
      restoredAnything = true;
    }

    if (restoredAnything) {
      window.dispatchEvent(new Event('storage'));
    }

    return restoredAnything;
  } catch (e) {
    console.error('Failed to import full Aafaq backup:', e);
    return false;
  }
}
