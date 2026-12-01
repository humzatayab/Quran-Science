import { NavigatorScreenParams } from '@react-navigation/native';

export type BottomTabParamList = {
  HomeTab: undefined;
  TopicsTab: undefined;
  QuranTab: undefined;
  ExploreTab: undefined;
  MoreTab: undefined;
};

export type RootStackParamList = {
  MainTabs: NavigatorScreenParams<BottomTabParamList>;
  TopicDetail: { slug: string };
  SurahReader: { surah: number; initialAyah?: number; fromTopicSlug?: string };
  PathDetail: { pathId: string };
  Bookmarks: undefined;
  LearningPaths: undefined;
  Duas: undefined;
  DuaDetail: { slug: string };
  Ikhtilaf: undefined;
  IkhtilafDetail: { slug: string };
  Roadmap: undefined;
  Settings: undefined;
  Methodology: undefined;
  About: undefined;
  SearchModal: { initialQuery?: string; mode?: 'quran' | 'global' };
};
