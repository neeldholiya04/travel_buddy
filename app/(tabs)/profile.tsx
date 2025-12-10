import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Spacing, Typography, BorderRadius } from '../../constants/theme';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { StorageService } from '../../services/storage.service';
import { useTripStore } from '../../store/tripStore';
import { POPULAR_CURRENCIES, DEFAULT_CURRENCY } from '../../constants/categories';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export default function ProfileScreen() {
  const { trips, reset } = useTripStore();
  const [defaultCurrency, setDefaultCurrency] = useState(DEFAULT_CURRENCY);
  const insets = useSafeAreaInsets();

  const handleClearAllData = () => {
    Alert.alert(
      'Clear All Data',
      'Are you sure you want to delete all trips and data? This action cannot be undone.',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete All',
          style: 'destructive',
          onPress: async () => {
            try {
              await StorageService.clearAll();
              reset();
              Alert.alert('Success', 'All data has been cleared');
            } catch (error) {
              Alert.alert('Error', 'Failed to clear data');
            }
          },
        },
      ]
    );
  };

  const handleExportData = () => {
    Alert.alert('Coming Soon', 'Export feature will be available in the next update');
  };

  const totalTrips = trips.length;
  const totalExpenses = trips.reduce((sum, trip) => sum + trip.expenses.length, 0);
  const totalPhotos = trips.reduce((sum, trip) => sum + trip.images.length, 0);

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {}
        <View style={styles.header}>
          <View style={styles.avatarContainer}>
            <Ionicons name="person" size={48} color={Colors.light.primary} />
          </View>
          <Text style={styles.headerTitle}>Travel Buddy</Text>
          <Text style={styles.headerSubtitle}>Your trip planning companion</Text>
        </View>

        {}
        <View style={styles.statsContainer}>
          <Card style={styles.statCard} variant="elevated" padding="medium">
            <Ionicons name="airplane-outline" size={32} color={Colors.light.primary} />
            <Text style={styles.statNumber}>{totalTrips}</Text>
            <Text style={styles.statLabel}>Trips</Text>
          </Card>
          <Card style={styles.statCard} variant="elevated" padding="medium">
            <Ionicons name="wallet-outline" size={32} color={Colors.light.secondary} />
            <Text style={styles.statNumber}>{totalExpenses}</Text>
            <Text style={styles.statLabel}>Expenses</Text>
          </Card>
          <Card style={styles.statCard} variant="elevated" padding="medium">
            <Ionicons name="camera-outline" size={32} color={Colors.light.info} />
            <Text style={styles.statNumber}>{totalPhotos}</Text>
            <Text style={styles.statLabel}>Photos</Text>
          </Card>
        </View>

        {}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Preferences</Text>

          <Card style={styles.settingCard}>
            <TouchableOpacity style={styles.settingItem}>
              <View style={styles.settingLeft}>
                <Ionicons name="cash-outline" size={24} color={Colors.light.primary} />
                <View style={styles.settingText}>
                  <Text style={styles.settingTitle}>Default Currency</Text>
                  <Text style={styles.settingSubtitle}>
                    {POPULAR_CURRENCIES.find((c) => c.code === defaultCurrency)?.name}
                  </Text>
                </View>
              </View>
              <Ionicons name="chevron-forward" size={20} color={Colors.light.textSecondary} />
            </TouchableOpacity>
          </Card>

          <Card style={styles.settingCard}>
            <TouchableOpacity style={styles.settingItem}>
              <View style={styles.settingLeft}>
                <Ionicons name="notifications-outline" size={24} color={Colors.light.primary} />
                <View style={styles.settingText}>
                  <Text style={styles.settingTitle}>Notifications</Text>
                  <Text style={styles.settingSubtitle}>Trip reminders and updates</Text>
                </View>
              </View>
              <Ionicons name="chevron-forward" size={20} color={Colors.light.textSecondary} />
            </TouchableOpacity>
          </Card>

          <Card style={styles.settingCard}>
            <TouchableOpacity style={styles.settingItem}>
              <View style={styles.settingLeft}>
                <Ionicons name="moon-outline" size={24} color={Colors.light.primary} />
                <View style={styles.settingText}>
                  <Text style={styles.settingTitle}>Dark Mode</Text>
                  <Text style={styles.settingSubtitle}>Coming soon</Text>
                </View>
              </View>
              <Ionicons name="chevron-forward" size={20} color={Colors.light.textSecondary} />
            </TouchableOpacity>
          </Card>
        </View>

        {}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Data</Text>

          <Card style={styles.settingCard}>
            <TouchableOpacity style={styles.settingItem} onPress={handleExportData}>
              <View style={styles.settingLeft}>
                <Ionicons name="download-outline" size={24} color={Colors.light.info} />
                <View style={styles.settingText}>
                  <Text style={styles.settingTitle}>Export Data</Text>
                  <Text style={styles.settingSubtitle}>Download your trips as JSON</Text>
                </View>
              </View>
              <Ionicons name="chevron-forward" size={20} color={Colors.light.textSecondary} />
            </TouchableOpacity>
          </Card>

          <Card style={styles.settingCard}>
            <TouchableOpacity style={styles.settingItem} onPress={handleClearAllData}>
              <View style={styles.settingLeft}>
                <Ionicons name="trash-outline" size={24} color={Colors.light.error} />
                <View style={styles.settingText}>
                  <Text style={[styles.settingTitle, { color: Colors.light.error }]}>
                    Clear All Data
                  </Text>
                  <Text style={styles.settingSubtitle}>Delete all trips permanently</Text>
                </View>
              </View>
              <Ionicons name="chevron-forward" size={20} color={Colors.light.textSecondary} />
            </TouchableOpacity>
          </Card>
        </View>

        {}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>About</Text>

          <Card style={styles.aboutCard}>
            <Text style={styles.aboutTitle}>Travel Buddy</Text>
            <Text style={styles.aboutVersion}>Version 1.0.0</Text>
            <Text style={styles.aboutText}>
              Your all-in-one trip planning companion. Plan itineraries, track expenses, and
              capture memories on the go.
            </Text>
            <View style={styles.aboutLinks}>
              <TouchableOpacity style={styles.aboutLink}>
                <Ionicons name="help-circle-outline" size={20} color={Colors.light.primary} />
                <Text style={styles.aboutLinkText}>Help & Support</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.aboutLink}>
                <Ionicons name="document-text-outline" size={20} color={Colors.light.primary} />
                <Text style={styles.aboutLinkText}>Terms of Service</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.aboutLink}>
                <Ionicons name="shield-checkmark-outline" size={20} color={Colors.light.primary} />
                <Text style={styles.aboutLinkText}>Privacy Policy</Text>
              </TouchableOpacity>
            </View>
          </Card>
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
  header: {
    alignItems: 'center',
    paddingBottom: Spacing.lg,
    paddingTop: Spacing.lg,
  },
  avatarContainer: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: Colors.light.primaryLight + '20',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: Spacing.md,
  },
  headerTitle: {
    ...Typography.h2,
    color: Colors.light.text,
  },
  headerSubtitle: {
    ...Typography.body,
    color: Colors.light.textSecondary,
    marginTop: Spacing.xs,
  },
  statsContainer: {
    flexDirection: 'row',
    paddingHorizontal: Spacing.lg,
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
  },
  section: {
    marginBottom: Spacing.xl,
  },
  sectionTitle: {
    ...Typography.h4,
    color: Colors.light.text,
    marginHorizontal: Spacing.lg,
    marginBottom: Spacing.md,
  },
  settingCard: {
    marginHorizontal: Spacing.lg,
    marginBottom: Spacing.sm,
  },
  settingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  settingLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  settingText: {
    marginLeft: Spacing.md,
    flex: 1,
  },
  settingTitle: {
    ...Typography.body,
    color: Colors.light.text,
    fontWeight: '600',
  },
  settingSubtitle: {
    ...Typography.bodySmall,
    color: Colors.light.textSecondary,
    marginTop: Spacing.xs,
  },
  aboutCard: {
    marginHorizontal: Spacing.lg,
  },
  aboutTitle: {
    ...Typography.h3,
    color: Colors.light.text,
    textAlign: 'center',
    marginBottom: Spacing.xs,
  },
  aboutVersion: {
    ...Typography.bodySmall,
    color: Colors.light.textSecondary,
    textAlign: 'center',
    marginBottom: Spacing.md,
  },
  aboutText: {
    ...Typography.body,
    color: Colors.light.textSecondary,
    textAlign: 'center',
    lineHeight: 24,
    marginBottom: Spacing.lg,
  },
  aboutLinks: {
    borderTopWidth: 1,
    borderTopColor: Colors.light.border,
    paddingTop: Spacing.md,
  },
  aboutLink: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: Spacing.sm,
  },
  aboutLinkText: {
    ...Typography.body,
    color: Colors.light.primary,
    marginLeft: Spacing.sm,
  },
});

