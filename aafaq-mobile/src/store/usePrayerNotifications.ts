import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as Notifications from 'expo-notifications';
import {
  calculatePrayerTimes,
  buildManualPrayerTimes,
  POPULAR_CITIES,
  CityLocation,
  PrayerTimeItem,
} from '../lib/prayerTimes';

export interface ManualPrayerSchedule {
  fajr: string; // "05:30" (24-hour format)
  dhuhr: string; // "12:30"
  asr: string; // "15:45"
  maghrib: string; // "17:15"
  isha: string; // "19:30"
}

export const DEFAULT_MANUAL_TIMES: ManualPrayerSchedule = {
  fajr: '05:30',
  dhuhr: '12:30',
  asr: '15:45',
  maghrib: '17:15',
  isha: '19:30',
};

export interface PrayerNotificationState {
  enabled: boolean;
  selectedCity: CityLocation;
  calculationMode: 'default' | 'manual';
  manualTimes: ManualPrayerSchedule;

  fajrEnabled: boolean;
  dhuhrEnabled: boolean;
  asrEnabled: boolean;
  maghribEnabled: boolean;
  ishaEnabled: boolean;

  setCity: (city: CityLocation) => void;
  setCalculationMode: (mode: 'default' | 'manual') => void;
  setManualPrayerTime: (
    prayerId: keyof ManualPrayerSchedule,
    timeStr: string
  ) => void;
  resetToDefaultTimes: () => void;

  toggleAllNotifications: (enabled: boolean) => Promise<boolean>;
  togglePrayer: (prayerId: 'fajr' | 'dhuhr' | 'asr' | 'maghrib' | 'isha') => Promise<void>;
  scheduleAllNotifications: () => Promise<void>;
  getActivePrayerTimes: (date?: Date) => PrayerTimeItem[];
}

// Configure notifications handler for beautiful heads-up alerts
Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: true,
    shouldSetBadge: false,
    shouldShowBanner: true,
    shouldShowList: true,
  }),
});

export const usePrayerNotifications = create<PrayerNotificationState>()(
  persist(
    (set, get) => ({
      enabled: false,
      selectedCity: POPULAR_CITIES[0], // Lahore default
      calculationMode: 'default',
      manualTimes: DEFAULT_MANUAL_TIMES,

      fajrEnabled: true,
      dhuhrEnabled: true,
      asrEnabled: true,
      maghribEnabled: true,
      ishaEnabled: true,

      setCity: (city) => {
        set({ selectedCity: city });
        if (get().enabled) {
          get().scheduleAllNotifications();
        }
      },

      setCalculationMode: (mode) => {
        set({ calculationMode: mode });
        if (get().enabled) {
          get().scheduleAllNotifications();
        }
      },

      setManualPrayerTime: (prayerId, timeStr) => {
        const cur = { ...get().manualTimes, [prayerId]: timeStr };
        set({ manualTimes: cur });
        if (get().enabled) {
          get().scheduleAllNotifications();
        }
      },

      resetToDefaultTimes: () => {
        set({
          calculationMode: 'default',
          manualTimes: DEFAULT_MANUAL_TIMES,
        });
        if (get().enabled) {
          get().scheduleAllNotifications();
        }
      },

      getActivePrayerTimes: (date: Date = new Date()) => {
        const state = get();
        if (state.calculationMode === 'manual') {
          return buildManualPrayerTimes(state.manualTimes, date);
        }
        return calculatePrayerTimes(date, state.selectedCity);
      },

      toggleAllNotifications: async (enabled) => {
        if (enabled) {
          const { status: existingStatus } = await Notifications.getPermissionsAsync();
          let finalStatus = existingStatus;
          if (existingStatus !== 'granted') {
            const { status } = await Notifications.requestPermissionsAsync();
            finalStatus = status;
          }
          if (finalStatus !== 'granted') {
            set({ enabled: false });
            return false;
          }

          set({ enabled: true });
          await get().scheduleAllNotifications();
          return true;
        } else {
          set({ enabled: false });
          await Notifications.cancelAllScheduledNotificationsAsync();
          return true;
        }
      },

      togglePrayer: async (prayerId) => {
        const key = `${prayerId}Enabled` as const;
        const currentVal = get()[key];
        set({ [key]: !currentVal } as any);
        if (get().enabled) {
          await get().scheduleAllNotifications();
        }
      },

      scheduleAllNotifications: async () => {
        try {
          await Notifications.cancelAllScheduledNotificationsAsync();
          const state = get();
          if (!state.enabled) return;

          const times = state.getActivePrayerTimes(new Date());

          for (const item of times) {
            if (item.id === 'sunrise') continue;

            const isPrayerEnabled =
              item.id === 'fajr'
                ? state.fajrEnabled
                : item.id === 'dhuhr'
                ? state.dhuhrEnabled
                : item.id === 'asr'
                ? state.asrEnabled
                : item.id === 'maghrib'
                ? state.maghribEnabled
                : state.ishaEnabled;

            if (!isPrayerEnabled) continue;

            const targetDate = new Date(item.date);
            // If already passed today, schedule for tomorrow
            if (targetDate.getTime() <= Date.now()) {
              targetDate.setDate(targetDate.getDate() + 1);
            }

            const triggerSeconds = Math.max(
              5,
              Math.floor((targetDate.getTime() - Date.now()) / 1000)
            );

            await Notifications.scheduleNotificationAsync({
              content: {
                title: `🕌 وقتِ نماز: ${item.nameUr} (${item.nameEn})`,
                body: `It is now time for ${item.nameEn} prayer (${item.timeStr}) in ${state.selectedCity.nameEn}. "Indeed, prayer has been decreed upon the believers a decree of specified times." (Surah An-Nisa 4:103)`,
                sound: true,
                vibrate: [0, 250, 250, 250],
                data: { prayerId: item.id, timeStr: item.timeStr },
              },
              trigger: {
                type: Notifications.SchedulableTriggerInputTypes.TIME_INTERVAL,
                seconds: triggerSeconds,
                repeats: true,
              },
            });
          }
        } catch (err) {
          console.warn('Failed to schedule prayer notifications', err);
        }
      },
    }),
    {
      name: 'aafaq-prayer-notifications-v2',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);
