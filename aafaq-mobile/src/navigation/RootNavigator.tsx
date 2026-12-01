import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { RootStackParamList } from './types';
import { BottomTabNavigator } from './BottomTabNavigator';
import { TopicDetailScreen } from '../screens/TopicDetailScreen';
import { SurahReaderScreen } from '../screens/SurahReaderScreen';
import { SettingsScreen } from '../screens/SettingsScreen';
import { AboutScreen } from '../screens/AboutScreen';
import { MethodologyScreen } from '../screens/MethodologyScreen';
import { BookmarksScreen } from '../screens/BookmarksScreen';
import { LearningPathsScreen } from '../screens/LearningPathsScreen';
import { PathDetailScreen } from '../screens/PathDetailScreen';
import { SearchModalScreen } from '../screens/SearchModalScreen';
import { DuasScreen } from '../screens/DuasScreen';
import { DuaDetailScreen } from '../screens/DuaDetailScreen';
import { IkhtilafScreen } from '../screens/IkhtilafScreen';
import { IkhtilafDetailScreen } from '../screens/IkhtilafDetailScreen';
import { RoadmapScreen } from '../screens/RoadmapScreen';

const Stack = createNativeStackNavigator<RootStackParamList>();

export const RootNavigator: React.FC = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
        animation: 'slide_from_right',
      }}
    >
      <Stack.Screen name="MainTabs" component={BottomTabNavigator} />
      <Stack.Screen name="TopicDetail" component={TopicDetailScreen} />
      <Stack.Screen name="SurahReader" component={SurahReaderScreen} />
      <Stack.Screen name="Duas" component={DuasScreen} />
      <Stack.Screen name="DuaDetail" component={DuaDetailScreen} />
      <Stack.Screen name="Ikhtilaf" component={IkhtilafScreen} />
      <Stack.Screen name="IkhtilafDetail" component={IkhtilafDetailScreen} />
      <Stack.Screen name="Roadmap" component={RoadmapScreen} />
      <Stack.Screen name="Settings" component={SettingsScreen} />
      <Stack.Screen name="About" component={AboutScreen} />
      <Stack.Screen name="Methodology" component={MethodologyScreen} />
      <Stack.Screen name="Bookmarks" component={BookmarksScreen} />
      <Stack.Screen name="LearningPaths" component={LearningPathsScreen} />
      <Stack.Screen name="PathDetail" component={PathDetailScreen} />
      <Stack.Screen
        name="SearchModal"
        component={SearchModalScreen}
        options={{ animation: 'fade_from_bottom' }}
      />
    </Stack.Navigator>
  );
};
