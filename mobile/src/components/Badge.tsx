import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Typography, Spacing, BorderRadius } from '../constants/theme';
import { getGradeBadgeColor } from '../utils/formatters';

interface BadgeProps {
  label: string;
  variant?: 'grade' | 'status' | 'custom';
  color?: string;
  bgColor?: string;
}

export const Badge: React.FC<BadgeProps> = ({
  label,
  variant = 'grade',
  color,
  bgColor,
}) => {
  let badgeColor = color;
  let bg = bgColor;

  if (variant === 'grade') {
    const styleInfo = getGradeBadgeColor(label);
    badgeColor = styleInfo.text;
    bg = styleInfo.bg;
  } else if (!bg && !badgeColor) {
    badgeColor = '#3b82f6';
    bg = 'rgba(59, 130, 246, 0.15)';
  }

  return (
    <View style={[styles.container, { backgroundColor: bg || 'rgba(255,255,255,0.1)' }]}>
      <Text style={[styles.text, { color: badgeColor || '#ffffff' }]}>{label}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: Spacing.sm,
    paddingVertical: 3,
    borderRadius: BorderRadius.full,
    alignSelf: 'flex-start',
  },
  text: {
    fontSize: Typography.fontSizes.xs,
    fontWeight: Typography.fontWeights.bold,
  },
});
