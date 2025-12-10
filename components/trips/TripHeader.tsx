import React from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Trip } from '../../types';
import { Colors, Spacing, Typography, BorderRadius } from '../../constants/theme';
import { DateHelpers } from '../../utils/dateHelpers';

interface TripHeaderProps {
  trip: Trip;
  onEdit?: () => void;
  onDelete?: () => void;
  onBack?: () => void;
}

export const TripHeader: React.FC<TripHeaderProps> = ({ trip, onEdit, onDelete, onBack }) => {
  return (
    <View style={styles.container}>
      {}
      <View style={styles.coverContainer}>
        {trip.coverImage ? (
          <Image source={{ uri: trip.coverImage }} style={styles.coverImage} />
        ) : (
          <View style={[styles.coverImage, styles.placeholderCover]}>
            <Ionicons name="airplane" size={64} color={Colors.light.primary} />
          </View>
        )}
        
        {}
        <View style={styles.gradientOverlay} />

        {}
        {onBack && (
          <TouchableOpacity style={styles.backButton} onPress={onBack}>
            <Ionicons name="arrow-back" size={24} color={Colors.light.background} />
          </TouchableOpacity>
        )}

        {}
        <View style={styles.actionButtons}>
          {onEdit && (
            <TouchableOpacity style={styles.actionButton} onPress={onEdit}>
              <Ionicons name="pencil" size={20} color={Colors.light.background} />
            </TouchableOpacity>
          )}
          {onDelete && (
            <TouchableOpacity style={styles.actionButton} onPress={onDelete}>
              <Ionicons name="trash" size={20} color={Colors.light.error} />
            </TouchableOpacity>
          )}
        </View>

        {}
        <View style={styles.titleOverlay}>
          <Text style={styles.tripName}>{trip.name}</Text>
          <View style={styles.locationRow}>
            <Ionicons name="location" size={16} color={Colors.light.background} />
            <Text style={styles.destination}>{trip.destination}</Text>
          </View>
          <View style={styles.dateRow}>
            <Ionicons name="calendar" size={14} color={Colors.light.background} />
            <Text style={styles.dateText}>
              {DateHelpers.getDateRangeString(trip.startDate, trip.endDate)}
            </Text>
          </View>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: Spacing.lg,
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
  gradientOverlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 200,
    backgroundColor: 'transparent',
    backgroundImage: 'linear-gradient(to bottom, transparent, rgba(0, 0, 0, 0.7))',
  },
  backButton: {
    position: 'absolute',
    top: 50,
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
    top: 50,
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
    padding: Spacing.lg,
  },
  tripName: {
    ...Typography.h2,
    color: Colors.light.background,
    marginBottom: Spacing.xs,
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Spacing.xs,
  },
  destination: {
    ...Typography.body,
    color: Colors.light.background,
    marginLeft: Spacing.xs,
  },
  dateRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  dateText: {
    ...Typography.bodySmall,
    color: Colors.light.background,
    marginLeft: Spacing.xs,
  },
});

