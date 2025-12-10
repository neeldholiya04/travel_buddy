import React from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Trip } from '../../types';
import { Colors, Spacing, Typography, BorderRadius, Shadows } from '../../constants/theme';
import { DateHelpers } from '../../utils/dateHelpers';
import { CurrencyService } from '../../services/currency.service';

interface TripCardProps {
  trip: Trip;
  onPress: () => void;
}

export const TripCard: React.FC<TripCardProps> = ({ trip, onPress }) => {
  const getTripStatus = () => {
    const now = new Date();
    const start = new Date(trip.startDate);
    const end = new Date(trip.endDate);

    if (now < start) {
      return { label: 'Upcoming', color: Colors.light.info };
    } else if (now > end) {
      return { label: 'Completed', color: Colors.light.textSecondary };
    } else {
      return { label: 'Ongoing', color: Colors.light.success };
    }
  };

  const status = getTripStatus();
  const duration = DateHelpers.getDaysBetween(trip.startDate, trip.endDate) + 1;
  const totalExpenses = trip.expenses.reduce((sum, exp) => sum + exp.amount, 0);
  const budgetPercentage = trip.budget > 0 ? (totalExpenses / trip.budget) * 100 : 0;

  return (
    <TouchableOpacity style={styles.container} onPress={onPress} activeOpacity={0.7}>
      {}
      <View style={styles.coverContainer}>
        {trip.coverImage ? (
          <Image source={{ uri: trip.coverImage }} style={styles.coverImage} />
        ) : (
          <View style={[styles.coverImage, styles.placeholderImage]}>
            <Ionicons name="airplane" size={48} color={Colors.light.primary} />
          </View>
        )}
        <View style={[styles.statusBadge, { backgroundColor: status.color }]}>
          <Text style={styles.statusText}>{status.label}</Text>
        </View>
      </View>

      {}
      <View style={styles.infoContainer}>
        <Text style={styles.tripName} numberOfLines={1}>
          {trip.name}
        </Text>
        <View style={styles.destinationRow}>
          <Ionicons name="location-outline" size={16} color={Colors.light.textSecondary} />
          <Text style={styles.destination} numberOfLines={1}>
            {trip.destination}
          </Text>
        </View>

        {}
        <View style={styles.dateRow}>
          <Ionicons name="calendar-outline" size={16} color={Colors.light.textSecondary} />
          <Text style={styles.dateText}>
            {DateHelpers.getDateRangeString(trip.startDate, trip.endDate)}
          </Text>
          <Text style={styles.durationText}>• {duration} days</Text>
        </View>

        {}
        {trip.budget > 0 && (
          <View style={styles.budgetContainer}>
            <View style={styles.budgetHeader}>
              <Text style={styles.budgetLabel}>Budget</Text>
              <Text style={styles.budgetAmount}>
                {CurrencyService.formatCurrency(totalExpenses, trip.currency)} / 
                {CurrencyService.formatCurrency(trip.budget, trip.currency)}
              </Text>
            </View>
            <View style={styles.progressBar}>
              <View
                style={[
                  styles.progressFill,
                  {
                    width: `${Math.min(budgetPercentage, 100)}%`,
                    backgroundColor:
                      budgetPercentage > 100
                        ? Colors.light.error
                        : budgetPercentage > 80
                        ? Colors.light.warning
                        : Colors.light.success,
                  },
                ]}
              />
            </View>
          </View>
        )}

        {}
        <View style={styles.statsRow}>
          <View style={styles.stat}>
            <Ionicons name="list-outline" size={16} color={Colors.light.primary} />
            <Text style={styles.statText}>{trip.itinerary.length} days planned</Text>
          </View>
          <View style={styles.stat}>
            <Ionicons name="camera-outline" size={16} color={Colors.light.primary} />
            <Text style={styles.statText}>{trip.images.length} photos</Text>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: Colors.light.surface,
    borderRadius: BorderRadius.lg,
    overflow: 'hidden',
    marginBottom: Spacing.lg,
    ...Shadows.medium,
  },
  coverContainer: {
    position: 'relative',
    height: 180,
    backgroundColor: Colors.light.surfaceVariant,
  },
  coverImage: {
    width: '100%',
    height: '100%',
  },
  placeholderImage: {
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: Colors.light.primaryLight + '20',
  },
  statusBadge: {
    position: 'absolute',
    top: Spacing.md,
    right: Spacing.md,
    paddingHorizontal: Spacing.sm,
    paddingVertical: Spacing.xs,
    borderRadius: BorderRadius.full,
  },
  statusText: {
    ...Typography.caption,
    color: Colors.light.background,
    fontWeight: '600',
  },
  infoContainer: {
    padding: Spacing.md,
  },
  tripName: {
    ...Typography.h4,
    color: Colors.light.text,
    marginBottom: Spacing.xs,
  },
  destinationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Spacing.sm,
  },
  destination: {
    ...Typography.body,
    color: Colors.light.textSecondary,
    marginLeft: Spacing.xs,
    flex: 1,
  },
  dateRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Spacing.md,
  },
  dateText: {
    ...Typography.bodySmall,
    color: Colors.light.textSecondary,
    marginLeft: Spacing.xs,
  },
  durationText: {
    ...Typography.bodySmall,
    color: Colors.light.textTertiary,
    marginLeft: Spacing.xs,
  },
  budgetContainer: {
    marginBottom: Spacing.md,
  },
  budgetHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: Spacing.xs,
  },
  budgetLabel: {
    ...Typography.bodySmall,
    color: Colors.light.textSecondary,
  },
  budgetAmount: {
    ...Typography.bodySmall,
    fontWeight: '600',
    color: Colors.light.text,
  },
  progressBar: {
    height: 6,
    backgroundColor: Colors.light.surfaceVariant,
    borderRadius: BorderRadius.full,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    borderRadius: BorderRadius.full,
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  stat: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  statText: {
    ...Typography.caption,
    color: Colors.light.textSecondary,
    marginLeft: Spacing.xs,
  },
});

