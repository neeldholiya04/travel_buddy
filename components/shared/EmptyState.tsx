import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Spacing, Typography } from '../../constants/theme';

interface EmptyStateProps {
  icon: keyof typeof Ionicons.glyphMap;
  title: string;
  subtitle?: string;
  action?: React.ReactNode;
}

export const EmptyState: React.FC<EmptyStateProps> = ({ icon, title, subtitle, action }) => {
  return (
    <View style={styles.container}>
      <Ionicons name={icon} size={80} color={Colors.light.textTertiary} />
      <Text style={styles.title}>{title}</Text>
      {subtitle && <Text style={styles.subtitle}>{subtitle}</Text>}
      {action && <View style={styles.action}>{action}</View>}
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: Spacing.xl },
  title: { ...Typography.h3, color: Colors.light.text, marginTop: Spacing.lg, textAlign: 'center' },
  subtitle: { ...Typography.body, color: Colors.light.textSecondary, marginTop: Spacing.xs, textAlign: 'center' },
  action: { marginTop: Spacing.xl },
});
