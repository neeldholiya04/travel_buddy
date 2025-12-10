import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  RefreshControl,
  Image,
} from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useTripStore } from '../../store/tripStore';
import { Colors, Spacing, Typography, BorderRadius, Shadows } from '../../constants/theme';
import { DateHelpers } from '../../utils/dateHelpers';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Trip } from '../../types';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export default function TripListScreen() {
  const router = useRouter();
  const { trips, loading, loadTrips } = useTripStore();
  const [refreshing, setRefreshing] = useState(false);
  const insets = useSafeAreaInsets();

  useEffect(() => {
    loadTrips();
  }, []);

  const onRefresh = async () => {
    setRefreshing(true);
    await loadTrips();
    setRefreshing(false);
  };

  const handleTripPress = (tripId: string) => {
    router.push(`/trip/${tripId}`);
  };

  const handleCreateTrip = () => {
    router.push('/trip/create');
  };

  const getTripStatus = (trip: Trip) => {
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

  const renderTripCard = ({ item }: { item: Trip }) => {
    const status = getTripStatus(item);
    const duration = DateHelpers.getDaysBetween(item.startDate, item.endDate) + 1;
    const totalExpenses = item.expenses.reduce((sum, exp) => sum + exp.amount, 0);
    const budgetPercentage = item.budget > 0 ? (totalExpenses / item.budget) * 100 : 0;

    return (
      <Card
        style={styles.tripCard}
        onPress={() => handleTripPress(item.id)}
        variant="elevated"
        padding="none"
      >
        {}
        <View style={styles.coverImageContainer}>
          {item.coverImage ? (
            <Image source={{ uri: item.coverImage }} style={styles.coverImage} />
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
        <View style={styles.tripInfo}>
          <Text style={styles.tripName} numberOfLines={1}>
            {item.name}
          </Text>
          <View style={styles.destinationRow}>
            <Ionicons name="location-outline" size={16} color={Colors.light.textSecondary} />
            <Text style={styles.destination} numberOfLines={1}>
              {item.destination}
            </Text>
          </View>

          {}
          <View style={styles.dateRow}>
            <Ionicons name="calendar-outline" size={16} color={Colors.light.textSecondary} />
            <Text style={styles.dateText}>
              {DateHelpers.getDateRangeString(item.startDate, item.endDate)}
            </Text>
            <Text style={styles.durationText}>• {duration} days</Text>
          </View>

          {}
          {item.budget > 0 && (
            <View style={styles.budgetContainer}>
              <View style={styles.budgetHeader}>
                <Text style={styles.budgetLabel}>Budget</Text>
                <Text style={styles.budgetAmount}>
                  {item.currency} {totalExpenses.toFixed(0)} / {item.budget.toFixed(0)}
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
              <Text style={styles.statText}>{item.itinerary.length} days planned</Text>
            </View>
            <View style={styles.stat}>
              <Ionicons name="camera-outline" size={16} color={Colors.light.primary} />
              <Text style={styles.statText}>{item.images.length} photos</Text>
            </View>
          </View>
        </View>
      </Card>
    );
  };

  const renderEmptyState = () => (
    <View style={styles.emptyContainer}>
      <Ionicons name="airplane-outline" size={80} color={Colors.light.textTertiary} />
      <Text style={styles.emptyTitle}>No trips yet</Text>
      <Text style={styles.emptySubtitle}>
        Start planning your next adventure!
      </Text>
      <Button
        title="Create Your First Trip"
        onPress={handleCreateTrip}
        style={styles.emptyButton}
      />
    </View>
  );

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      {}
      <View style={styles.header}>
        <View>
          <Text style={styles.headerTitle}>My Trips</Text>
          <Text style={styles.headerSubtitle}>
            {trips.length} {trips.length === 1 ? 'trip' : 'trips'}
          </Text>
        </View>
      </View>

      {}
      {trips.length === 0 && !loading ? (
        renderEmptyState()
      ) : (
        <FlatList
          data={trips}
          renderItem={renderTripCard}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
          refreshControl={
            <RefreshControl
              refreshing={refreshing}
              onRefresh={onRefresh}
              tintColor={Colors.light.primary}
            />
          }
        />
      )}

      {}
      {trips.length > 0 && (
        <TouchableOpacity style={styles.fab} onPress={handleCreateTrip}>
          <Ionicons name="add" size={28} color={Colors.light.background} />
        </TouchableOpacity>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.light.background,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: Spacing.lg,
    paddingBottom: Spacing.md,
  },
  headerTitle: {
    ...Typography.h2,
    color: Colors.light.text,
  },
  headerSubtitle: {
    ...Typography.bodySmall,
    color: Colors.light.textSecondary,
    marginTop: Spacing.xs,
  },
  listContent: {
    padding: Spacing.lg,
    paddingBottom: 100,
  },
  tripCard: {
    marginBottom: Spacing.lg,
  },
  coverImageContainer: {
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
  tripInfo: {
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
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: Spacing.xl,
  },
  emptyTitle: {
    ...Typography.h3,
    color: Colors.light.text,
    marginTop: Spacing.lg,
    marginBottom: Spacing.xs,
  },
  emptySubtitle: {
    ...Typography.body,
    color: Colors.light.textSecondary,
    textAlign: 'center',
    marginBottom: Spacing.xl,
  },
  emptyButton: {
    paddingHorizontal: Spacing.xxl,
  },
  fab: {
    position: 'absolute',
    bottom: Spacing.xl,
    right: Spacing.xl,
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: Colors.light.primary,
    justifyContent: 'center',
    alignItems: 'center',
    ...Shadows.large,
  },
});

