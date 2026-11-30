/**
 * Offline Astronomical Prayer Times Calculation Engine for Aafaq Mobile.
 * Zero runtime network dependencies.
 * Uses Karachi / University of Islamic Sciences (standard in Pakistan/South Asia, Hanafi Asr ratio = 2)
 * and Muslim World League conventions.
 * Dynamically adjusts solar declination and equation of time across all 365 days (winter and summer).
 */

export interface PrayerTimeItem {
  id: 'fajr' | 'sunrise' | 'dhuhr' | 'asr' | 'maghrib' | 'isha';
  nameEn: string;
  nameUr: string;
  timeStr: string; // e.g. "05:15 AM"
  date: Date;
  isPassed: boolean;
}

export interface CityLocation {
  nameEn: string;
  nameUr: string;
  lat: number;
  lng: number;
  timezone: number; // UTC offset in hours, e.g. 5 for PKT
}

export const POPULAR_CITIES: CityLocation[] = [
  { nameEn: 'Lahore', nameUr: 'لاہور', lat: 31.5204, lng: 74.3587, timezone: 5 },
  { nameEn: 'Karachi', nameUr: 'کراچی', lat: 24.8607, lng: 67.0011, timezone: 5 },
  { nameEn: 'Islamabad / Rawalpindi', nameUr: 'اسلام آباد / راولپنڈی', lat: 33.6844, lng: 73.0479, timezone: 5 },
  { nameEn: 'Faisalabad', nameUr: 'فیصل آباد', lat: 31.4504, lng: 73.135, timezone: 5 },
  { nameEn: 'Peshawar', nameUr: 'پشاور', lat: 34.0151, lng: 71.5249, timezone: 5 },
  { nameEn: 'Quetta', nameUr: 'کوئٹہ', lat: 30.1798, lng: 66.975, timezone: 5 },
  { nameEn: 'Multan', nameUr: 'ملتان', lat: 30.1575, lng: 71.5249, timezone: 5 },
  { nameEn: 'Sialkot', nameUr: 'سیالکوٹ', lat: 32.4945, lng: 74.5229, timezone: 5 },
  { nameEn: 'Gujranwala', nameUr: 'گوجرانوالہ', lat: 32.1877, lng: 74.1945, timezone: 5 },
  { nameEn: 'Makkah', nameUr: 'مکہ مکرمہ', lat: 21.4225, lng: 39.8262, timezone: 3 },
  { nameEn: 'Madinah', nameUr: 'مدینہ منورہ', lat: 24.5247, lng: 39.5692, timezone: 3 },
  { nameEn: 'Dubai', nameUr: 'دبئی', lat: 25.2048, lng: 55.2708, timezone: 4 },
  { nameEn: 'London', nameUr: 'لندن', lat: 51.5074, lng: -0.1278, timezone: 0 },
  { nameEn: 'New York', nameUr: 'نیویارک', lat: 40.7128, lng: -74.006, timezone: -5 },
];

function degToRad(deg: number): number {
  return (deg * Math.PI) / 180.0;
}

function radToDeg(rad: number): number {
  return (rad * 180.0) / Math.PI;
}

export function formatTimeString(hours: number): string {
  let normalized = hours % 24;
  if (normalized < 0) normalized += 24;

  const h = Math.floor(normalized);
  const m = Math.floor((normalized - h) * 60);

  const period = h >= 12 ? 'PM' : 'AM';
  const displayH = h % 12 === 0 ? 12 : h % 12;
  const displayM = m < 10 ? `0${m}` : `${m}`;

  return `${displayH}:${displayM} ${period}`;
}

export function parse24HourTo12Hour(time24: string): string {
  const parts = time24.split(':');
  if (parts.length < 2) return time24;
  const h = parseInt(parts[0], 10);
  const m = parseInt(parts[1], 10);
  const period = h >= 12 ? 'PM' : 'AM';
  const displayH = h % 12 === 0 ? 12 : h % 12;
  const displayM = m < 10 ? `0${m}` : `${m}`;
  return `${displayH}:${displayM} ${period}`;
}

export function calculatePrayerTimes(
  date: Date = new Date(),
  city: CityLocation = POPULAR_CITIES[0] // Default Lahore
): PrayerTimeItem[] {
  const { lat, lng, timezone } = city;

  // Exact Day of the year for seasonal solar declination
  const startOfYear = new Date(date.getFullYear(), 0, 0);
  const diff = date.getTime() - startOfYear.getTime();
  const dayOfYear = Math.floor(diff / (1000 * 60 * 60 * 24));

  // Solar declination formula
  const declination =
    23.45 * Math.sin(degToRad((360 / 365) * (dayOfYear - 81)));

  // Equation of time formula (in minutes)
  const b = degToRad((360 / 365) * (dayOfYear - 81));
  const eot =
    9.87 * Math.sin(2 * b) - 7.53 * Math.cos(b) - 1.5 * Math.sin(b);

  // Solar noon
  const noon = 12 + (4 * (timezone * 15 - lng) - eot) / 60;

  // Karachi / MWL Fajr 18° twilight
  const fajrAngle = 18;
  const ishaAngle = 18;

  const cosHourAngleFajr =
    (-Math.sin(degToRad(fajrAngle)) -
      Math.sin(degToRad(lat)) * Math.sin(degToRad(declination))) /
    (Math.cos(degToRad(lat)) * Math.cos(degToRad(declination)));

  const hourAngleFajr =
    cosHourAngleFajr >= -1 && cosHourAngleFajr <= 1
      ? radToDeg(Math.acos(cosHourAngleFajr))
      : 105;

  const fajrHours = noon - hourAngleFajr / 15;

  // Sunrise (zenith 90.833°)
  const cosHourAngleSunrise =
    (-Math.sin(degToRad(0.833)) -
      Math.sin(degToRad(lat)) * Math.sin(degToRad(declination))) /
    (Math.cos(degToRad(lat)) * Math.cos(degToRad(declination)));

  const hourAngleSunrise =
    cosHourAngleSunrise >= -1 && cosHourAngleSunrise <= 1
      ? radToDeg(Math.acos(cosHourAngleSunrise))
      : 90;

  const sunriseHours = noon - hourAngleSunrise / 15;
  const maghribHours = noon + hourAngleSunrise / 15;

  // Dhuhr (solar noon + slight buffer)
  const dhuhrHours = noon + 0.05;

  // Asr (Hanafi juristic standard: shadow factor = 2, accurately reflecting South Asian prayer schedules across seasons)
  const asrAlt = radToDeg(
    Math.atan(1 / (2 + Math.tan(degToRad(Math.abs(lat - declination)))))
  );
  const cosHourAngleAsr =
    (Math.sin(degToRad(asrAlt)) -
      Math.sin(degToRad(lat)) * Math.sin(degToRad(declination))) /
    (Math.cos(degToRad(lat)) * Math.cos(degToRad(declination)));

  const hourAngleAsr =
    cosHourAngleAsr >= -1 && cosHourAngleAsr <= 1
      ? radToDeg(Math.acos(cosHourAngleAsr))
      : 55;

  const asrHours = noon + hourAngleAsr / 15;

  // Isha (twilight angle 18°)
  const cosHourAngleIsha =
    (-Math.sin(degToRad(ishaAngle)) -
      Math.sin(degToRad(lat)) * Math.sin(degToRad(declination))) /
    (Math.cos(degToRad(lat)) * Math.cos(degToRad(declination)));

  const hourAngleIsha =
    cosHourAngleIsha >= -1 && cosHourAngleIsha <= 1
      ? radToDeg(Math.acos(cosHourAngleIsha))
      : 105;

  const ishaHours = noon + hourAngleIsha / 15;

  const now = new Date();
  const makeDate = (hours: number): Date => {
    const d = new Date(date);
    const h = Math.floor(hours % 24);
    const m = Math.floor((hours % 1) * 60);
    d.setHours(h, m, 0, 0);
    return d;
  };

  const times: PrayerTimeItem[] = [
    {
      id: 'fajr',
      nameEn: 'Fajr',
      nameUr: 'فجر',
      timeStr: formatTimeString(fajrHours),
      date: makeDate(fajrHours),
      isPassed: now.getTime() > makeDate(fajrHours).getTime(),
    },
    {
      id: 'sunrise',
      nameEn: 'Sunrise',
      nameUr: 'طلوعِ آفتاب',
      timeStr: formatTimeString(sunriseHours),
      date: makeDate(sunriseHours),
      isPassed: now.getTime() > makeDate(sunriseHours).getTime(),
    },
    {
      id: 'dhuhr',
      nameEn: 'Dhuhr',
      nameUr: 'ظہر',
      timeStr: formatTimeString(dhuhrHours),
      date: makeDate(dhuhrHours),
      isPassed: now.getTime() > makeDate(dhuhrHours).getTime(),
    },
    {
      id: 'asr',
      nameEn: 'Asr',
      nameUr: 'عصر',
      timeStr: formatTimeString(asrHours),
      date: makeDate(asrHours),
      isPassed: now.getTime() > makeDate(asrHours).getTime(),
    },
    {
      id: 'maghrib',
      nameEn: 'Maghrib',
      nameUr: 'مغرب',
      timeStr: formatTimeString(maghribHours),
      date: makeDate(maghribHours),
      isPassed: now.getTime() > makeDate(maghribHours).getTime(),
    },
    {
      id: 'isha',
      nameEn: 'Isha',
      nameUr: 'عشاء',
      timeStr: formatTimeString(ishaHours),
      date: makeDate(ishaHours),
      isPassed: now.getTime() > makeDate(ishaHours).getTime(),
    },
  ];

  return times;
}

/**
 * Builds custom prayer times from manual user settings
 */
export function buildManualPrayerTimes(
  manual: { fajr: string; dhuhr: string; asr: string; maghrib: string; isha: string },
  date: Date = new Date()
): PrayerTimeItem[] {
  const now = new Date();

  const parseToDate = (timeStr: string): Date => {
    const d = new Date(date);
    const parts = timeStr.split(':');
    const h = parseInt(parts[0], 10) || 12;
    const m = parseInt(parts[1], 10) || 0;
    d.setHours(h, m, 0, 0);
    return d;
  };

  const prayers: Array<{ id: 'fajr' | 'dhuhr' | 'asr' | 'maghrib' | 'isha'; nameEn: string; nameUr: string; raw: string }> = [
    { id: 'fajr', nameEn: 'Fajr', nameUr: 'فجر', raw: manual.fajr || '05:30' },
    { id: 'dhuhr', nameEn: 'Dhuhr', nameUr: 'ظہر', raw: manual.dhuhr || '12:30' },
    { id: 'asr', nameEn: 'Asr', nameUr: 'عصر', raw: manual.asr || '15:45' },
    { id: 'maghrib', nameEn: 'Maghrib', nameUr: 'مغرب', raw: manual.maghrib || '17:15' },
    { id: 'isha', nameEn: 'Isha', nameUr: 'عشاء', raw: manual.isha || '19:30' },
  ];

  return prayers.map((p) => {
    const d = parseToDate(p.raw);
    return {
      id: p.id,
      nameEn: p.nameEn,
      nameUr: p.nameUr,
      timeStr: parse24HourTo12Hour(p.raw),
      date: d,
      isPassed: now.getTime() > d.getTime(),
    };
  });
}

export function getNextPrayer(times: PrayerTimeItem[]): {
  current: PrayerTimeItem;
  next: PrayerTimeItem;
  minutesUntilNext: number;
} {
  const now = new Date().getTime();
  const primaryPrayers = times.filter((p) => p.id !== 'sunrise');

  for (let i = 0; i < primaryPrayers.length; i++) {
    if (primaryPrayers[i].date.getTime() > now) {
      const current = i > 0 ? primaryPrayers[i - 1] : primaryPrayers[primaryPrayers.length - 1];
      const next = primaryPrayers[i];
      const minutes = Math.max(0, Math.round((next.date.getTime() - now) / (1000 * 60)));
      return { current, next, minutesUntilNext: minutes };
    }
  }

  // If all prayers today have passed, next is Fajr tomorrow
  const current = primaryPrayers[primaryPrayers.length - 1];
  const next = primaryPrayers[0];
  const tomorrowFajr = new Date(next.date);
  tomorrowFajr.setDate(tomorrowFajr.getDate() + 1);
  const minutes = Math.max(0, Math.round((tomorrowFajr.getTime() - now) / (1000 * 60)));

  return { current, next, minutesUntilNext: minutes };
}
