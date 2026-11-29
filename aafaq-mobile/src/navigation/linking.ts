import { LinkingOptions } from '@react-navigation/native';
import { RootStackParamList } from './types';

export const linking: LinkingOptions<RootStackParamList> = {
  prefixes: ['aafaq://', 'https://aafaq.app'],
  config: {
    screens: {
      MainTabs: {
        screens: {
          HomeTab: 'home',
          TopicsTab: 'topics',
          QuranTab: 'quran',
          ExploreTab: 'explore',
          MoreTab: 'more',
        },
      },
      TopicDetail: 'topics/:slug',
      SurahReader: 'quran/:surah/:initialAyah?',
      PathDetail: 'paths/:pathId',
      Bookmarks: 'bookmarks',
      LearningPaths: 'learning-paths',
      Settings: 'settings',
      Methodology: 'methodology',
      About: 'about',
      SearchModal: 'search',
    },
  },
};
