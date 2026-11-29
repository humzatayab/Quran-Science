import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useSettings } from '../store/useSettings';
import { LIGHT_THEME, DARK_THEME, SEPIA_THEME, ThemeColors } from '../theme/colors';
import { isRTLLanguage } from '../i18n';
import { FONTS, getUrduTextStyle } from '../theme/typography';
import { ShieldAlert } from 'lucide-react-native';

const DISCLAIMER_TEXT = {
  en: {
    title: 'Health & Medical Disclaimer',
    body: 'Educational information only. This is not medical advice. Always consult a qualified doctor or healthcare professional for any health decision.',
  },
  ur: {
    title: 'طبی و صحتی تنبیہ',
    body: 'صرف تعلیمی اور تحقیقی معلومات۔ یہ طبی مشورہ نہیں ہے۔ صحت سے متعلق کسی بھی فیصلے کے لیے ہمیشہ مستند معالج سے رجوع کریں۔',
  },
  ar: {
    title: 'إخلاء مسؤولية طبية',
    body: 'معلومات تعليمية وتوثيقية فقط، ولا تعد مشورة طبية بأي حال. استشر طبيبًا مختصًا قبل اتخاذ أي قرار صحي.',
  },
};

export const HealthDisclaimer: React.FC = () => {
  const { theme, language, urduFont } = useSettings();
  const isRTL = isRTLLanguage(language);

  const activeTheme: ThemeColors =
    theme === 'sepia'
      ? SEPIA_THEME
      : theme === 'dark'
      ? DARK_THEME
      : LIGHT_THEME;

  const content = DISCLAIMER_TEXT[language] || DISCLAIMER_TEXT.en;

  const bg =
    theme === 'dark'
      ? 'rgba(239, 68, 68, 0.12)'
      : theme === 'sepia'
      ? 'rgba(180, 83, 9, 0.15)'
      : 'rgba(239, 68, 68, 0.08)';

  const border =
    theme === 'dark'
      ? 'rgba(239, 68, 68, 0.35)'
      : theme === 'sepia'
      ? 'rgba(180, 83, 9, 0.4)'
      : 'rgba(239, 68, 68, 0.25)';

  const accent =
    theme === 'dark' ? '#F87171' : theme === 'sepia' ? '#B45309' : '#DC2626';

  return (
    <View
      style={[
        styles.banner,
        {
          backgroundColor: bg,
          borderColor: border,
          flexDirection: isRTL ? 'row-reverse' : 'row',
        },
      ]}
    >
      <ShieldAlert size={20} color={accent} style={isRTL ? styles.iconRTL : styles.iconLTR} />
      <View style={{ flex: 1 }}>
        <Text
          style={[
            styles.title,
            language === 'ur' && getUrduTextStyle(urduFont, 13),
            {
              color: accent,
              textAlign: isRTL ? 'right' : 'left',
              fontFamily: FONTS.sansSemibold,
            },
          ]}
        >
          {content.title}
        </Text>
        <Text
          style={[
            styles.body,
            language === 'ur' && getUrduTextStyle(urduFont, 12),
            {
              color: activeTheme.text,
              textAlign: isRTL ? 'right' : 'left',
              fontFamily: FONTS.sans,
            },
          ]}
        >
          {content.body}
        </Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  banner: {
    borderRadius: 12,
    borderWidth: 1,
    padding: 12,
    alignItems: 'flex-start',
    marginVertical: 10,
  },
  iconLTR: {
    marginRight: 10,
    marginTop: 2,
  },
  iconRTL: {
    marginLeft: 10,
    marginTop: 2,
  },
  title: {
    fontSize: 13,
    marginBottom: 3,
  },
  body: {
    fontSize: 12,
    lineHeight: 18,
  },
});
