import * as Notifications from 'expo-notifications';
import { Platform } from 'react-native';

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: false,
    shouldSetBadge: false,
    shouldShowBanner: true,
    shouldShowList: true,
  }),
});

export const DAILY_REMINDER_ID = 'aafaq-daily-reminder';

/**
 * Requests local notification permissions if not already granted.
 */
export async function requestNotificationPermission(): Promise<boolean> {
  const settings = await Notifications.getPermissionsAsync();
  if (settings.granted || settings.ios?.status === Notifications.IosAuthorizationStatus.PROVISIONAL) {
    return true;
  }

  const requested = await Notifications.requestPermissionsAsync({
    ios: {
      allowAlert: true,
      allowBadge: false,
      allowSound: true,
    },
  });

  return (
    requested.granted ||
    requested.ios?.status === Notifications.IosAuthorizationStatus.PROVISIONAL
  );
}

/**
 * Schedules a recurring 100% local daily reflection notification.
 * ZERO remote servers, zero network calls.
 */
export async function scheduleDailyReflection(hour: number, minute: number): Promise<boolean> {
  try {
    const granted = await requestNotificationPermission();
    if (!granted) return false;

    // Cancel existing
    await cancelDailyReflection();

    await Notifications.scheduleNotificationAsync({
      identifier: DAILY_REMINDER_ID,
      content: {
        title: 'Aafaq (آفاق) • Daily Quran Reflection',
        body: 'Pause for a moment of reflection on the signs of creation in the Quran.',
        data: { deepLink: 'aafaq://quran/13/2' },
      },
      trigger: {
        type: Notifications.SchedulableTriggerInputTypes.DAILY,
        hour,
        minute,
      },
    });

    return true;
  } catch {
    return false;
  }
}

/**
 * Cancels any scheduled daily reflection notification.
 */
export async function cancelDailyReflection(): Promise<void> {
  try {
    await Notifications.cancelScheduledNotificationAsync(DAILY_REMINDER_ID);
  } catch {
    // Ignore if not scheduled
  }
}
