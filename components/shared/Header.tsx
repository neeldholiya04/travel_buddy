import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Colors, Spacing, Typography } from '../../constants/theme';

interface HeaderProps {
  title: string;
  subtitle?: string;
  leftAction?: React.ReactNode;
  rightAction?: React.ReactNode;
}

export const Header: React.FC<HeaderProps> = ({ title, subtitle, leftAction, rightAction }) => {
  return (
    <View style={styles.container}>
      {leftAction && <View style={styles.leftAction}>{leftAction}</View>}
      <View style={styles.textContainer}>
        <Text style={styles.title}>{title}</Text>
        {subtitle && <Text style={styles.subtitle}>{subtitle}</Text>}
      </View>
      {rightAction && <View style={styles.rightAction}>{rightAction}</View>}
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: Spacing.lg, paddingVertical: Spacing.md, borderBottomWidth: 1, borderBottomColor: Colors.light.border },
  textContainer: { flex: 1, marginHorizontal: Spacing.md },
  title: { ...Typography.h3, color: Colors.light.text },
  subtitle: { ...Typography.bodySmall, color: Colors.light.textSecondary, marginTop: Spacing.xs },
  leftAction: { justifyContent: 'center' },
  rightAction: { justifyContent: 'center' },
});
