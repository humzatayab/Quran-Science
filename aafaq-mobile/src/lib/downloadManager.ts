/**
 * On-Demand Download & Asset Management System for Aafaq Mobile.
 *
 * This system allows keeping the initial APK install size extremely lightweight (< 60MB),
 * while enabling users to download optional heavy data packages (e.g. Audio Recitations,
 * High-Res Tafsir images, offline audio translations) post-installation.
 *
 * HOW IT WORKS:
 * 1. Storage Location: Saved locally in FileSystem.documentDirectory (private, persistent).
 * 2. Hosting: Can be hosted for 100% FREE on:
 *    - GitHub Releases (Assets attached to a release tag, e.g. github.com/user/repo/releases/download/v1.0.0/audio-mishary.zip)
 *    - Cloudflare R2 (10GB free storage, 0 egress fees)
 *    - Vercel Blob or Supabase Storage
 */

import * as FileSystem from 'expo-file-system/legacy';

export interface DownloadablePackage {
  id: string;
  nameEn: string;
  nameUr: string;
  sizeMb: number;
  downloadUrl: string; // Remote URL hosted on GitHub Releases / Cloudflare R2
  localDirName: string;
  description: string;
}

export const OPTIONAL_DOWNLOAD_PACKAGES: DownloadablePackage[] = [
  {
    id: 'quran-audio-mishary',
    nameEn: 'Complete Quran Audio (Mishary Rashid)',
    nameUr: 'مکمل آڈیو تلاوت (مشاری راشد العفاسی)',
    sizeMb: 680,
    downloadUrl: 'https://cdn.islamic.network/quran/audio-surah/128/ar.alafasy/',
    localDirName: 'audio_alafasy',
    description: 'High-quality MP3 recitation of all 114 Surahs for 100% offline listening.',
  },
  {
    id: 'urdu-tafsir-audio',
    nameEn: 'Urdu Audio Translation (Dr. Israr Ahmad)',
    nameUr: 'اردو آڈیو ترجمہ و تفسیر (ڈاکٹر اسرار احمد)',
    sizeMb: 420,
    downloadUrl: 'https://cdn.islamic.network/quran/audio-surah/64/ur.ahmedali/',
    localDirName: 'audio_urdu',
    description: 'Verse-by-verse Urdu explanation audio pack.',
  },
  {
    id: 'high-res-science-diagrams',
    nameEn: 'HD Scientific Diagrams & Infographics',
    nameUr: 'ایچ ڈی سائنسی خاکے اور تصویری جائزے',
    sizeMb: 45,
    downloadUrl: 'https://raw.githubusercontent.com/aafaq-app/assets/main/diagrams/',
    localDirName: 'science_hd',
    description: 'High-resolution empirical science comparison charts for all 28 topics.',
  },
];

/**
 * Check if a package has already been downloaded to local device storage
 */
export async function isPackageDownloaded(pkg: DownloadablePackage): Promise<boolean> {
  try {
    const dir = `${FileSystem.documentDirectory}${pkg.localDirName}/`;
    const info = await FileSystem.getInfoAsync(dir);
    return info.exists && info.isDirectory;
  } catch (e) {
    return false;
  }
}

/**
 * Get total storage space used by downloaded optional packages
 */
export async function getDownloadedStorageSize(): Promise<number> {
  let totalBytes = 0;
  try {
    for (const pkg of OPTIONAL_DOWNLOAD_PACKAGES) {
      const dir = `${FileSystem.documentDirectory}${pkg.localDirName}/`;
      const info = await FileSystem.getInfoAsync(dir);
      if (info.exists && (info as any).size) {
        totalBytes += (info as any).size;
      }
    }
  } catch (e) {
    console.warn('Failed to calculate downloaded storage size', e);
  }
  return totalBytes;
}

/**
 * Download a file or package to local document directory with progress tracking
 */
export async function downloadPackage(
  pkg: DownloadablePackage,
  onProgress?: (progress: number) => void
): Promise<boolean> {
  try {
    const targetDir = `${FileSystem.documentDirectory}${pkg.localDirName}/`;
    const dirInfo = await FileSystem.getInfoAsync(targetDir);
    if (!dirInfo.exists) {
      await FileSystem.makeDirectoryAsync(targetDir, { intermediates: true });
    }

    const downloadResumable = FileSystem.createDownloadResumable(
      pkg.downloadUrl,
      `${targetDir}package.data`,
      {},
      (downloadProgress) => {
        const progress =
          downloadProgress.totalBytesWritten / downloadProgress.totalBytesExpectedToWrite;
        if (onProgress && !isNaN(progress)) {
          onProgress(progress);
        }
      }
    );

    const result = await downloadResumable.downloadAsync();
    return !!result && result.status === 200;
  } catch (e) {
    console.error(`Failed to download package ${pkg.id}:`, e);
    return false;
  }
}

/**
 * Delete a downloaded package to free up device storage
 */
export async function deletePackage(pkg: DownloadablePackage): Promise<boolean> {
  try {
    const targetDir = `${FileSystem.documentDirectory}${pkg.localDirName}/`;
    const dirInfo = await FileSystem.getInfoAsync(targetDir);
    if (dirInfo.exists) {
      await FileSystem.deleteAsync(targetDir, { idempotent: true });
    }
    return true;
  } catch (e) {
    console.error(`Failed to delete package ${pkg.id}:`, e);
    return false;
  }
}
