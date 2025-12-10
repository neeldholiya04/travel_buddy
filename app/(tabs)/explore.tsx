import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
} from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Spacing, Typography, BorderRadius, Shadows } from '../../constants/theme';
import { Card } from '../../components/ui/Card';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

interface Destination {
  id: string;
  name: string;
  country: string;
  description: string;
  image: string;
  popular: boolean;
}

const POPULAR_DESTINATIONS: Destination[] = [
  {
    id: '1',
    name: 'Paris',
    country: 'France',
    description: 'The City of Light',
    image: '🗼',
    popular: true,
  },
  {
    id: '2',
    name: 'Tokyo',
    country: 'Japan',
    description: 'Modern meets traditional',
    image: '🗾',
    popular: true,
  },
  {
    id: '3',
    name: 'New York',
    country: 'USA',
    description: 'The Big Apple',
    image: '🗽',
    popular: true,
  },
  {
    id: '4',
    name: 'Dubai',
    country: 'UAE',
    description: 'Luxury in the desert',
    image: '🏙️',
    popular: true,
  },
  {
    id: '5',
    name: 'Bali',
    country: 'Indonesia',
    description: 'Tropical paradise',
    image: '🏝️',
    popular: false,
  },
  {
    id: '6',
    name: 'Rome',
    country: 'Italy',
    description: 'The Eternal City',
    image: '🏛️',
    popular: false,
  },
];

export default function ExploreScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();

  const handleDestinationPress = (destination: Destination) => {
    
    router.push({
      pathname: '/trip/create',
      params: { destination: `${destination.name}, ${destination.country}` },
    });
  };

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {}
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Explore</Text>
          <Text style={styles.headerSubtitle}>Discover your next adventure</Text>
        </View>

        {}
        <View style={styles.searchContainer}>
          <Ionicons name="search-outline" size={20} color={Colors.light.textSecondary} />
          <Text style={styles.searchPlaceholder}>Search destinations...</Text>
        </View>

        {}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Popular Destinations</Text>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.horizontalScroll}
          >
            {POPULAR_DESTINATIONS.filter((d) => d.popular).map((destination) => (
              <TouchableOpacity
                key={destination.id}
                style={styles.popularCard}
                onPress={() => handleDestinationPress(destination)}
              >
                <Text style={styles.destinationEmoji}>{destination.image}</Text>
                <Text style={styles.popularCardTitle}>{destination.name}</Text>
                <Text style={styles.popularCardSubtitle}>{destination.country}</Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        {}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>All Destinations</Text>
          {POPULAR_DESTINATIONS.map((destination) => (
            <Card
              key={destination.id}
              style={styles.destinationCard}
              onPress={() => handleDestinationPress(destination)}
              variant="elevated"
            >
              <View style={styles.destinationContent}>
                <Text style={styles.destinationEmojiLarge}>{destination.image}</Text>
                <View style={styles.destinationInfo}>
                  <Text style={styles.destinationName}>{destination.name}</Text>
                  <Text style={styles.destinationCountry}>{destination.country}</Text>
                  <Text style={styles.destinationDescription}>
                    {destination.description}
                  </Text>
                </View>
                <Ionicons
                  name="chevron-forward"
                  size={24}
                  color={Colors.light.textSecondary}
                />
              </View>
            </Card>
          ))}
        </View>

        {}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Travel Tips</Text>
          <Card style={styles.tipCard} variant="outlined">
            <View style={styles.tipHeader}>
              <Ionicons name="bulb-outline" size={24} color={Colors.light.warning} />
              <Text style={styles.tipTitle}>Pro Tip</Text>
            </View>
            <Text style={styles.tipText}>
              Book flights on Tuesday afternoons for the best deals. Airlines typically release
              sales on Monday evenings.
            </Text>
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
    paddingHorizontal: Spacing.lg,
    paddingBottom: Spacing.md,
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
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.light.surface,
    marginHorizontal: Spacing.lg,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderRadius: BorderRadius.lg,
    marginBottom: Spacing.lg,
  },
  searchPlaceholder: {
    ...Typography.body,
    color: Colors.light.textSecondary,
    marginLeft: Spacing.sm,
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
  horizontalScroll: {
    paddingHorizontal: Spacing.lg,
  },
  popularCard: {
    width: 120,
    height: 140,
    backgroundColor: Colors.light.surface,
    borderRadius: BorderRadius.lg,
    marginRight: Spacing.md,
    padding: Spacing.md,
    justifyContent: 'center',
    alignItems: 'center',
    ...Shadows.small,
  },
  destinationEmoji: {
    fontSize: 48,
    marginBottom: Spacing.sm,
  },
  popularCardTitle: {
    ...Typography.bodySmall,
    fontWeight: '600',
    color: Colors.light.text,
    textAlign: 'center',
  },
  popularCardSubtitle: {
    ...Typography.caption,
    color: Colors.light.textSecondary,
    textAlign: 'center',
  },
  destinationCard: {
    marginHorizontal: Spacing.lg,
    marginBottom: Spacing.md,
  },
  destinationContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  destinationEmojiLarge: {
    fontSize: 48,
    marginRight: Spacing.md,
  },
  destinationInfo: {
    flex: 1,
  },
  destinationName: {
    ...Typography.h4,
    color: Colors.light.text,
  },
  destinationCountry: {
    ...Typography.bodySmall,
    color: Colors.light.textSecondary,
    marginTop: Spacing.xs,
  },
  destinationDescription: {
    ...Typography.bodySmall,
    color: Colors.light.textTertiary,
    marginTop: Spacing.xs,
  },
  tipCard: {
    marginHorizontal: Spacing.lg,
  },
  tipHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Spacing.sm,
  },
  tipTitle: {
    ...Typography.h4,
    color: Colors.light.text,
    marginLeft: Spacing.sm,
  },
  tipText: {
    ...Typography.body,
    color: Colors.light.textSecondary,
    lineHeight: 24,
  },
});

