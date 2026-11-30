import React, { useState, useCallback } from 'react';
import { View, StyleSheet, useColorScheme } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { NavigationContainer } from '@react-navigation/native';
import { StatusBar } from 'expo-status-bar';
import * as SplashScreen from 'expo-splash-screen';
import { useFonts } from 'expo-font';
import { RootNavigator } from './src/navigation/RootNavigator';
import { linking } from './src/navigation/linking';
import { useSettings } from './src/store/useSettings';
import { StartupSplashScreen } from './src/components/StartupSplashScreen';
import { LIGHT_THEME, DARK_THEME, SEPIA_THEME } from './src/theme/colors';

// Keep native splash screen visible while initial fonts load
SplashScreen.preventAutoHideAsync().catch(() => {});

export default function App() {
  const systemScheme = useColorScheme();
  const { theme } = useSettings();
  const [splashFinished, setSplashFinished] = useState(false);

  const [fontsLoaded, fontError] = useFonts({
    UthmanicHafs: require('./assets/fonts/uthmanic-hafs.ttf'),
    NotoSansArabic: require('./assets/fonts/noto-sans-arabic.ttf'),
    NotoNastaliqUrdu: require('./assets/fonts/noto-nastaliq-urdu.ttf'),
    JameelNooriNastaleeq: require('./assets/fonts/jameel-noori-nastaleeq.ttf'),
    AmiriRegular: require('./assets/fonts/amiri-regular.ttf'),
    AmiriBold: require('./assets/fonts/amiri-bold.ttf'),
    IndoPakQuran: require('./assets/fonts/indopak-quran.ttf'),
    InterRegular: require('./assets/fonts/inter-regular.ttf'),
    InterSemiBold: require('./assets/fonts/inter-semibold.ttf'),
  });

  const onLayoutRootView = useCallback(async () => {
    if (fontsLoaded || fontError) {
      await SplashScreen.hideAsync().catch(() => {});
    }
  }, [fontsLoaded, fontError]);

  if (!fontsLoaded && !fontError) {
    return null;
  }

  const activeTheme =
    theme === 'system'
      ? systemScheme === 'dark'
        ? DARK_THEME
        : LIGHT_THEME
      : theme === 'sepia'
      ? SEPIA_THEME
      : theme === 'dark'
      ? DARK_THEME
      : LIGHT_THEME;

  return (
    <SafeAreaProvider onLayout={onLayoutRootView}>
      <View style={[styles.container, { backgroundColor: activeTheme.bg }]}>
        <StatusBar style={activeTheme.mode === 'dark' ? 'light' : 'dark'} />
        
        {!splashFinished ? (
          <StartupSplashScreen onFinish={() => setSplashFinished(true)} />
        ) : (
          <NavigationContainer linking={linking}>
            <RootNavigator />
          </NavigationContainer>
        )}
      </View>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
