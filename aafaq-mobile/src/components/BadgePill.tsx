import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ViewStyle } from 'react-native';
import { BADGE_COLORS } from '../theme/colors';
import { ANNOTATION_CONFIGS } from '../lib/linkIndex';
import { AnnotationType } from '../types';
import { useSettings } from '../store/useSettings';
import { FONTS } from '../theme/typography';
import {
  Sparkles,
  UserCheck,
  Calendar,
  HeartHandshake,
  Compass,
  Scale,
  Award,
  BookMarked,
  Quote,
  Flame,
  Sun,
  MapPin,
} from 'lucide-react-native';

const ICON_MAP: Record<string, React.ComponentType<{ size: number; color: string }>> = {
  Sparkles,
  UserCheck,
  Calendar,
  HeartHandshake,
  Compass,
  Scale,
  Award,
  BookMarked,
  Quote,
  Flame,
  Sun,
  MapPin,
};

interface BadgePillProps {
  type: AnnotationType;
  label?: string;
  count?: number;
  onPress?: () => void;
  style?: ViewStyle;
  size?: 'sm' | 'md';
  showIcon?: boolean;
}

export const BadgePill: React.FC<BadgePillProps> = ({
  type,
  label,
  count,
  onPress,
  style,
  size = 'md',
  showIcon = true,
}) => {
  const { language } = useSettings();
  const config = ANNOTATION_CONFIGS[type];
  const colorDef = BADGE_COLORS[type] || BADGE_COLORS.science;

  const displayLabel = label || (config?.label ? (config.label as any)[language] || config.label.en : type);
  const IconComponent = showIcon && config?.iconName ? ICON_MAP[config.iconName] : null;

  const isSmall = size === 'sm';

  const content = (
    <View
      style={[
        styles.pill,
        {
          backgroundColor: colorDef.bg,
          borderColor: colorDef.border,
          paddingVertical: isSmall ? 3 : 5,
          paddingHorizontal: isSmall ? 7 : 10,
        },
        style,
      ]}
    >
      {IconComponent && <IconComponent size={isSmall ? 11 : 13} color={colorDef.text} />}
      <Text
        style={[
          styles.text,
          {
            color: colorDef.text,
            fontSize: isSmall ? 11 : 12,
          },
        ]}
        numberOfLines={1}
      >
        {displayLabel}
        {count !== undefined && count > 1 ? ` (${count})` : ''}
      </Text>
    </View>
  );

  if (onPress) {
    return (
      <TouchableOpacity activeOpacity={0.7} onPress={onPress}>
        {content}
      </TouchableOpacity>
    );
  }

  return content;
};

const styles = StyleSheet.create({
  pill: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 8,
    borderWidth: 1,
    gap: 4,
    alignSelf: 'flex-start',
  },
  text: {
    fontFamily: FONTS.sansSemibold,
    letterSpacing: 0.1,
  },
});
