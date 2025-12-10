import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Trip } from '../../types';
import { Colors, Spacing, Typography, BorderRadius, Shadows } from '../../constants/theme';
import { DateHelpers } from '../../utils/dateHelpers';
import { CurrencyService } from '../../services/currency.service';

interface TripStatsProps {
  trip: Trip;
}

export const TripStats: React.FC<TripStatsProps> = ({ trip }) => {
  const duration = DateHelpers.getDaysBetween(trip.startDate, trip.endDate) + 1;
  const daysRemaining = DateHelpers.getDaysBetween(new Date().toISOString(), trip.startDate);
  const totalExpenses = trip.expenses.reduce((sum, exp) => sum + exp.amount, 0);
  const activitiesCount = trip.itinerary.reduce((sum, day) => sum + day.activities.length, 0);

  const stats = [
    {
      icon: 'calendar-outline',
      label: 'Duration',
      value: `${duration} days`,
      color: Colors.light.primary,
    },
    {
      icon: 'time-outline',
      label: daysRemaining > 0 ? 'Days to go' : 'Status',
      value: daysRemaining > 0 ? `${daysRemaining} days` : 'Ongoing',
      color: Colors.light.info,
    },
    {
      icon: 'wallet-outline',
      label: 'Total Spent',
      value: CurrencyService.formatCurrency(totalExpenses, trip.currency),
      color: Colors.light.secondary,
    },
    {
      icon: 'list-outline',
      label: 'Activities',
      value: `${activitiesCount} planned`,
      color: Colors.light.success,
    },
    {
      icon: 'camera-outline',
      label: 'Photos',
      value: `${trip.images.length} captured`,
      color: Colors.light.warning,
    },
  ];

  return (
    <View style={styles.container}>
      {stats.map((stat, index) => (
        <View key={index} style={styles.statCard}>
          <View style={[styles.iconContainer, { backgroundColor: stat.color + '20' }]}>
            <Ionicons name={stat.icon as any} size={24} color={stat.color} />
          </View>
          <Text style={styles.statValue}>{stat.value}</Text>
          <Text style={styles.statLabel}>{stat.label}</Text>
        </View>
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginHorizontal: -Spacing.xs,
  },
  statCard: {
    width: '48%',
    backgroundColor: Colors.light.surface,
    borderRadius: BorderRadius.lg,
    padding: Spacing.md,
    marginHorizontal: '1%',
    marginBottom: Spacing.md,
    alignItems: 'center',
    ...Shadows.small,
  },
  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: BorderRadius.md,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: Spacing.sm,
  },
  statValue: {
    ...Typography.body,
    fontWeight: '700',
    color: Colors.light.text,
    marginBottom: Spacing.xs,
    textAlign: 'center',
  },
  statLabel: {
    ...Typography.caption,
    color: Colors.light.textSecondary,
    textAlign: 'center',
  },
});
