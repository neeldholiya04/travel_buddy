import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  Alert,
} from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useTripStore } from '../../store/tripStore';
import { Colors, Spacing, Typography, BorderRadius, Shadows } from '../../constants/theme';
import { DateHelpers } from '../../utils/dateHelpers';
import { CurrencyService } from '../../services/currency.service';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export default function TripDetailsScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams();
  const { getTrip, deleteTrip } = useTripStore();
  const insets = useSafeAreaInsets();
  
  const trip = getTrip(id as string);
  const [totalExpenses, setTotalExpenses] = useState(0);

  useEffect(() => {
    if (trip) {
      const total = trip.expenses.reduce((sum, expense) => sum + expense.amount, 0);
      setTotalExpenses(total);
    }
  }, [trip]);

  if (!trip) {
    return (
      <View style={styles.container}>
        <Text style={styles.errorText}>Trip not found</Text>
      </View>
    );
  }

  const duration = DateHelpers.getDaysBetween(trip.startDate, trip.endDate) + 1;
  const budgetPercentage = trip.budget > 0 ? (totalExpenses / trip.budget) * 100 : 0;
  const daysRemaining = DateHelpers.getDaysBetween(new Date().toISOString(), trip.startDate);

  const handleDelete = () => {
    Alert.alert(
      'Delete Trip',
      `Are you sure you want to delete "${trip.name}"? This action cannot be undone.`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: async () => {
            await deleteTrip(trip.id);
            router.back();
          },
        },
      ]
    );
  };

  return (
    <View style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.coverContainer}>
          {trip.coverImage ? (
            <Image source={{ uri: trip.coverImage }} style={styles.coverImage} />
          ) : (
            <View style={[styles.coverImage, styles.placeholderCover]}>
              <Ionicons name="airplane" size={64} color={Colors.light.primary} />
            </View>
          )}
          
          <TouchableOpacity style={[styles.backButton, { top: insets.top + Spacing.sm }]} onPress={() => router.back()}>
            <Ionicons name="arrow-back" size={24} color={Colors.light.background} />
          </TouchableOpacity>

          <View style={[styles.actionButtons, { top: insets.top + Spacing.sm }]}>
            <TouchableOpacity style={styles.actionButton}>
              <Ionicons name="pencil" size={20} color={Colors.light.background} />
            </TouchableOpacity>
            <TouchableOpacity style={styles.actionButton} onPress={handleDelete}>
              <Ionicons name="trash" size={20} color={Colors.light.error} />
            </TouchableOpacity>
          </View>

          <View style={styles.titleOverlay}>
            <Text style={styles.tripName}>{trip.name}</Text>
            <View style={styles.locationRow}>
              <Ionicons name="location" size={16} color={Colors.light.background} />
              <Text style={styles.destination}>{trip.destination}</Text>
            </View>
          </View>
        </View>

        <View style={styles.content}>
          <Card style={styles.dateCard} variant="elevated">
            <View style={styles.dateRow}>
              <View style={styles.dateColumn}>
                <Text style={styles.dateLabel}>Start Date</Text>
                <Text style={styles.dateValue}>
                  {DateHelpers.formatDate(trip.startDate, 'short')}
                </Text>
              </View>
              <Ionicons name="arrow-forward" size={24} color={Colors.light.textSecondary} />
              <View style={styles.dateColumn}>
                <Text style={styles.dateLabel}>End Date</Text>
                <Text style={styles.dateValue}>
                  {DateHelpers.formatDate(trip.endDate, 'short')}
                </Text>
              </View>
            </View>
            <View style={styles.durationInfo}>
              <Ionicons name="calendar-outline" size={16} color={Colors.light.primary} />
              <Text style={styles.durationText}>
                {duration} days • {daysRemaining > 0 ? `${daysRemaining} days to go` : 'Ongoing'}
              </Text>
            </View>
          </Card>

          {trip.budget > 0 && (
            <Card style={styles.budgetCard} variant="elevated">
              <View style={styles.budgetHeader}>
                <Text style={styles.cardTitle}>Budget Overview</Text>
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
              <Text style={styles.budgetStatus}>
                {budgetPercentage > 100
                  ? `Over budget by ${CurrencyService.formatCurrency(totalExpenses - trip.budget, trip.currency)}`
                  : `${CurrencyService.formatCurrency(trip.budget - totalExpenses, trip.currency)} remaining`}
              </Text>
            </Card>
          )}

          <View style={styles.statsGrid}>
            <Card style={styles.statCard} variant="elevated" padding="medium">
              <Ionicons name="list-outline" size={32} color={Colors.light.primary} />
              <Text style={styles.statNumber}>{trip.itinerary.length}</Text>
              <Text style={styles.statLabel}>Days Planned</Text>
            </Card>
            <Card style={styles.statCard} variant="elevated" padding="medium">
              <Ionicons name="wallet-outline" size={32} color={Colors.light.secondary} />
              <Text style={styles.statNumber}>{trip.expenses.length}</Text>
              <Text style={styles.statLabel}>Expenses</Text>
            </Card>
            <Card style={styles.statCard} variant="elevated" padding="medium">
              <Ionicons name="camera-outline" size={32} color={Colors.light.info} />
              <Text style={styles.statNumber}>{trip.images.length}</Text>
              <Text style={styles.statLabel}>Photos</Text>
            </Card>
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Manage Your Trip</Text>

            <Card style={styles.actionCard} onPress={() => router.push({ pathname: '/trip/itinerary', params: { id: trip.id } })}>
              <View style={styles.actionCardContent}>
                <View style={[styles.actionIcon, { backgroundColor: Colors.light.primary + '20' }]}>
                  <Ionicons name="calendar" size={28} color={Colors.light.primary} />
                </View>
                <View style={styles.actionCardText}>
                  <Text style={styles.actionCardTitle}>Itinerary</Text>
                  <Text style={styles.actionCardSubtitle}>
                    Plan your daily activities
                  </Text>
                </View>
                <Ionicons name="chevron-forward" size={24} color={Colors.light.textSecondary} />
              </View>
            </Card>

            <Card style={styles.actionCard} onPress={() => router.push({ pathname: '/trip/expenses', params: { id: trip.id } })}>
              <View style={styles.actionCardContent}>
                <View style={[styles.actionIcon, { backgroundColor: Colors.light.secondary + '20' }]}>
                  <Ionicons name="wallet" size={28} color={Colors.light.secondary} />
                </View>
                <View style={styles.actionCardText}>
                  <Text style={styles.actionCardTitle}>Expenses</Text>
                  <Text style={styles.actionCardSubtitle}>
                    Track your spending
                  </Text>
                </View>
                <Ionicons name="chevron-forward" size={24} color={Colors.light.textSecondary} />
              </View>
            </Card>

            <Card style={styles.actionCard} onPress={() => router.push({ pathname: '/trip/gallery', params: { id: trip.id } })}>
              <View style={styles.actionCardContent}>
                <View style={[styles.actionIcon, { backgroundColor: Colors.light.info + '20' }]}>
                  <Ionicons name="images" size={28} color={Colors.light.info} />
                </View>
                <View style={styles.actionCardText}>
                  <Text style={styles.actionCardTitle}>Photo Gallery</Text>
                  <Text style={styles.actionCardSubtitle}>
                    View and upload photos
                  </Text>
                </View>
                <Ionicons name="chevron-forward" size={24} color={Colors.light.textSecondary} />
              </View>
            </Card>
          </View>
        </View>

        <View style={{ height: 100 }} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.light.background,
  },
  coverContainer: {
    height: 300,
    position: 'relative',
  },
  coverImage: {
    width: '100%',
    height: '100%',
  },
  placeholderCover: {
    backgroundColor: Colors.light.primaryLight + '30',
    justifyContent: 'center',
    alignItems: 'center',
  },
  backButton: {
    position: 'absolute',
    left: Spacing.lg,
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  actionButtons: {
    position: 'absolute',
    right: Spacing.lg,
    flexDirection: 'row',
  },
  actionButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: Spacing.sm,
  },
  titleOverlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.6)',
    padding: Spacing.lg,
  },
  tripName: {
    ...Typography.h2,
    color: Colors.light.background,
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: Spacing.xs,
  },
  destination: {
    ...Typography.body,
    color: Colors.light.background,
    marginLeft: Spacing.xs,
  },
  content: {
    padding: Spacing.lg,
  },
  dateCard: {
    marginBottom: Spacing.lg,
  },
  dateRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.md,
  },
  dateColumn: {
    flex: 1,
  },
  dateLabel: {
    ...Typography.caption,
    color: Colors.light.textSecondary,
    marginBottom: Spacing.xs,
  },
  dateValue: {
    ...Typography.h4,
    color: Colors.light.text,
  },
  durationInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingTop: Spacing.md,
    borderTopWidth: 1,
    borderTopColor: Colors.light.border,
  },
  durationText: {
    ...Typography.bodySmall,
    color: Colors.light.textSecondary,
    marginLeft: Spacing.xs,
  },
  budgetCard: {
    marginBottom: Spacing.lg,
  },
  budgetHeader: {
    marginBottom: Spacing.sm,
  },
  cardTitle: {
    ...Typography.h4,
    color: Colors.light.text,
    marginBottom: Spacing.xs,
  },
  budgetAmount: {
    ...Typography.body,
    color: Colors.light.text,
    fontWeight: '600',
  },
  progressBar: {
    height: 8,
    backgroundColor: Colors.light.surfaceVariant,
    borderRadius: BorderRadius.full,
    overflow: 'hidden',
    marginVertical: Spacing.sm,
  },
  progressFill: {
    height: '100%',
    borderRadius: BorderRadius.full,
  },
  budgetStatus: {
    ...Typography.bodySmall,
    color: Colors.light.textSecondary,
  },
  statsGrid: {
    flexDirection: 'row',
    marginBottom: Spacing.xl,
  },
  statCard: {
    flex: 1,
    marginHorizontal: Spacing.xs,
    alignItems: 'center',
  },
  statNumber: {
    ...Typography.h2,
    color: Colors.light.text,
    marginTop: Spacing.sm,
  },
  statLabel: {
    ...Typography.caption,
    color: Colors.light.textSecondary,
    marginTop: Spacing.xs,
    textAlign: 'center',
  },
  section: {
    marginBottom: Spacing.xl,
  },
  sectionTitle: {
    ...Typography.h4,
    color: Colors.light.text,
    marginBottom: Spacing.md,
  },
  actionCard: {
    marginBottom: Spacing.md,
  },
  actionCardContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  actionIcon: {
    width: 56,
    height: 56,
    borderRadius: BorderRadius.lg,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: Spacing.md,
  },
  actionCardText: {
    flex: 1,
  },
  actionCardTitle: {
    ...Typography.body,
    fontWeight: '600',
    color: Colors.light.text,
  },
  actionCardSubtitle: {
    ...Typography.bodySmall,
    color: Colors.light.textSecondary,
    marginTop: Spacing.xs,
  },
  errorText: {
    ...Typography.h3,
    color: Colors.light.error,
    textAlign: 'center',
    marginTop: Spacing.xxl,
  },
});
