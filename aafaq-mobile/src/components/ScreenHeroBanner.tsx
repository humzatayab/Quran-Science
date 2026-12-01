import React from 'react';
import { View, Text, StyleSheet, Image, ImageSourcePropType } from 'react-native';
import { FONTS } from '../theme/typography';

interface ScreenHeroBannerProps {
  imageSource?: ImageSourcePropType;
  badgeText?: string;
  title: string;
  urduTitle?: string;
  subtitle?: string;
  children?: React.ReactNode;
}

export const ScreenHeroBanner: React.FC<ScreenHeroBannerProps> = ({
  imageSource,
  badgeText,
  title,
  urduTitle,
  subtitle,
  children,
}) => {
  return (
    <View style={styles.container}>
      {imageSource && (
        <Image source={imageSource} style={styles.bgImage} resizeMode="cover" />
      )}
      <View style={styles.scrim} />
      <View style={styles.content}>
        {badgeText && (
          <View style={styles.badge}>
            <Text style={styles.badgeText}>{badgeText}</Text>
          </View>
        )}
        <Text style={styles.title}>{title}</Text>
        {urduTitle && (
          <Text style={styles.urduTitle} numberOfLines={2}>
            {urduTitle}
          </Text>
        )}
        {subtitle && (
          <Text style={styles.subtitle} numberOfLines={3}>
            {subtitle}
          </Text>
        )}
        {children}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    borderRadius: 20,
    overflow: 'hidden',
    backgroundColor: '#09120F',
    minHeight: 168,
    justifyContent: 'flex-end',
    borderWidth: 1,
    borderColor: 'rgba(52, 211, 153, 0.25)',
    marginBottom: 14,
  },
  bgImage: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    width: '100%',
    height: '100%',
    opacity: 0.72,
  },
  scrim: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(7, 13, 11, 0.62)',
  },
  content: {
    padding: 18,
    gap: 6,
  },
  badge: {
    alignSelf: 'flex-start',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
    backgroundColor: 'rgba(16, 185, 129, 0.22)',
    borderWidth: 1,
    borderColor: 'rgba(52, 211, 153, 0.35)',
    marginBottom: 2,
  },
  badgeText: {
    color: '#6EE7B7',
    fontSize: 11,
    fontFamily: FONTS.sansBold,
  },
  title: {
    color: '#FFFFFF',
    fontSize: 21,
    fontFamily: FONTS.sansBold,
    lineHeight: 26,
  },
  urduTitle: {
    color: '#6EE7B7',
    fontSize: 15,
    fontFamily: FONTS.urduNastaliq,
    textAlign: 'right',
    lineHeight: 28,
  },
  subtitle: {
    color: 'rgba(255, 255, 255, 0.82)',
    fontSize: 12,
    fontFamily: FONTS.sansRegular,
    lineHeight: 18,
  },
});
