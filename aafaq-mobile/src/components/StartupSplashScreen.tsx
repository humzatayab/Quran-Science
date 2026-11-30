import React, { useEffect, useRef } from 'react';
import { View, Text, StyleSheet, Animated, Image, Dimensions } from 'react-native';
import { FONTS } from '../theme/typography';

const { width } = Dimensions.get('window');

interface StartupSplashScreenProps {
  onFinish: () => void;
}

export const StartupSplashScreen: React.FC<StartupSplashScreenProps> = ({ onFinish }) => {
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(0.85)).current;
  const pulseAnim = useRef(new Animated.Value(1)).current;
  const exitAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    // 1. Entrance animation: Fade in and scale up
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 700,
        useNativeDriver: true,
      }),
      Animated.spring(scaleAnim, {
        toValue: 1,
        friction: 6,
        tension: 40,
        useNativeDriver: true,
      }),
    ]).start();

    // 2. Pulse effect on glowing emblem
    Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, {
          toValue: 1.08,
          duration: 900,
          useNativeDriver: true,
        }),
        Animated.timing(pulseAnim, {
          toValue: 1,
          duration: 900,
          useNativeDriver: true,
        }),
      ])
    ).start();

    // 3. Smooth exit after 2.2 seconds
    const timer = setTimeout(() => {
      Animated.timing(exitAnim, {
        toValue: 0,
        duration: 500,
        useNativeDriver: true,
      }).start(() => {
        onFinish();
      });
    }, 2200);

    return () => clearTimeout(timer);
  }, [fadeAnim, scaleAnim, pulseAnim, exitAnim, onFinish]);

  return (
    <Animated.View style={[styles.container, { opacity: exitAnim }]}>
      <Animated.View
        style={[
          styles.contentBox,
          {
            opacity: fadeAnim,
            transform: [{ scale: scaleAnim }],
          },
        ]}
      >
        {/* Official Brand Logo (Light Calligraphy + Wordmark) */}
        <Animated.View
          style={[
            styles.logoWrapper,
            {
              transform: [{ scale: pulseAnim }],
            },
          ]}
        >
          <Image
            source={require('../../assets/logo-light.png')}
            style={styles.logoImage}
            resizeMode="contain"
          />
        </Animated.View>

        {/* Quranic Verse */}
        <View style={styles.verseBox}>
          <Text style={styles.verseArabic}>
            سَنُرِيهِمْ ءَايَٰتِنَا فِى ٱلْءَافَاقِ وَفِىٓ أَنفُسِهِمْ
          </Text>
          <Text style={styles.verseRef}>Surah Fussilat 41:53</Text>
        </View>

        {/* Pulsing Loading Dots Indicator */}
        <View style={styles.loadingRow}>
          <View style={[styles.dot, styles.dot1]} />
          <View style={[styles.dot, styles.dot2]} />
          <View style={[styles.dot, styles.dot3]} />
        </View>
      </Animated.View>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: '#121614', // Deep Night Emerald
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 9999,
  },
  contentBox: {
    alignItems: 'center',
    paddingHorizontal: 24,
    maxWidth: width - 48,
  },
  logoWrapper: {
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 28,
  },
  logoImage: {
    width: Math.min(width * 0.7, 240),
    height: 120,
  },
  verseBox: {
    backgroundColor: 'rgba(31, 92, 77, 0.2)',
    paddingVertical: 12,
    paddingHorizontal: 18,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: 'rgba(201, 169, 92, 0.25)',
    alignItems: 'center',
    marginBottom: 28,
  },
  verseArabic: {
    fontFamily: FONTS.arabicHafs,
    fontSize: 14,
    color: '#EAEAEA',
    textAlign: 'center',
    lineHeight: 28,
  },
  verseRef: {
    fontSize: 11,
    color: '#C9A95C',
    marginTop: 4,
    fontFamily: FONTS.sansRegular,
  },
  loadingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#C9A95C',
  },
  dot1: { opacity: 0.4 },
  dot2: { opacity: 0.8 },
  dot3: { opacity: 1.0 },
});
