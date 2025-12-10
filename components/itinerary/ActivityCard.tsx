import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Activity } from '../../types';
import { Colors, Spacing, Typography, BorderRadius, Shadows } from '../../constants/theme';
import { DateHelpers } from '../../utils/dateHelpers';

interface ActivityCardProps {
  activity: Activity;
  onEdit: () => void;
  onDelete: () => void;
  showTimeline?: boolean;
}

export const ActivityCard: React.FC<ActivityCardProps> = ({
  activity,
  onEdit,
  onDelete,
  showTimeline = true,
}) => {
  const duration = Math.abs(
    new Date(activity.endTime).getTime() - new Date(activity.startTime).getTime()
  );
  const hours = Math.floor(duration / (1000 * 60 * 60));
  const minutes = Math.floor((duration % (1000 * 60 * 60)) / (1000 * 60));

  return (
    <TouchableOpacity style={styles.container} onPress={onEdit} activeOpacity={0.7}>
      {showTimeline && (
        <View style={styles.timeline}>
          <View style={styles.timeDot} />
          <View style={styles.timelineConnector} />
        </View>
      )}

      <View style={styles.card}>
        <View style={styles.header}>
          <View style={styles.timeContainer}>
            <Text style={styles.startTime}>
              {DateHelpers.formatTime(activity.startTime)}
            </Text>
            <Ionicons name="arrow-forward" size={12} color={Colors.light.textTertiary} />
            <Text style={styles.endTime}>
              {DateHelpers.formatTime(activity.endTime)}
            </Text>
          </View>
          <TouchableOpacity onPress={onDelete} style={styles.deleteButton}>
            <Ionicons name="trash-outline" size={18} color={Colors.light.error} />
          </TouchableOpacity>
        </View>

        <Text style={styles.title}>{activity.title}</Text>

        {activity.description && (
          <Text style={styles.description} numberOfLines={2}>
            {activity.description}
          </Text>
        )}

        {activity.location && (
          <View style={styles.locationRow}>
            <Ionicons name="location-outline" size={14} color={Colors.light.textSecondary} />
            <Text style={styles.locationText}>{activity.location}</Text>
          </View>
        )}

        <View style={styles.footer}>
          <View style={styles.durationBadge}>
            <Ionicons name="time-outline" size={12} color={Colors.light.primary} />
            <Text style={styles.durationText}>
              {hours > 0 && `${hours}h `}
              {minutes}min
            </Text>
          </View>
        </View>

        {activity.notes && (
          <View style={styles.notesContainer}>
            <Ionicons name="document-text-outline" size={14} color={Colors.light.textSecondary} />
            <Text style={styles.notesText} numberOfLines={2}>
              {activity.notes}
            </Text>
          </View>
        )}
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    marginBottom: Spacing.md,
  },
  timeline: {
    width: 40,
    alignItems: 'center',
    paddingTop: Spacing.md,
  },
  timeDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: Colors.light.primary,
    marginBottom: Spacing.xs,
  },
  timelineConnector: {
    flex: 1,
    width: 2,
    backgroundColor: Colors.light.border,
    minHeight: 60,
  },
  card: {
    flex: 1,
    backgroundColor: Colors.light.surface,
    borderRadius: BorderRadius.lg,
    padding: Spacing.md,
    ...Shadows.small,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.sm,
  },
  timeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.light.primaryLight + '20',
    paddingHorizontal: Spacing.sm,
    paddingVertical: 4,
    borderRadius: BorderRadius.sm,
  },
  startTime: {
    ...Typography.caption,
    color: Colors.light.primary,
    fontWeight: '600',
  },
  endTime: {
    ...Typography.caption,
    color: Colors.light.primary,
    fontWeight: '600',
  },
  deleteButton: {
    padding: Spacing.xs,
  },
  title: {
    ...Typography.body,
    fontWeight: '600',
    color: Colors.light.text,
    marginBottom: Spacing.xs,
  },
  description: {
    ...Typography.bodySmall,
    color: Colors.light.textSecondary,
    marginBottom: Spacing.sm,
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Spacing.sm,
  },
  locationText: {
    ...Typography.caption,
    color: Colors.light.textSecondary,
    marginLeft: Spacing.xs,
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  durationBadge: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  durationText: {
    ...Typography.caption,
    color: Colors.light.primary,
    marginLeft: Spacing.xs,
    fontWeight: '600',
  },
  notesContainer: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginTop: Spacing.sm,
    paddingTop: Spacing.sm,
    borderTopWidth: 1,
    borderTopColor: Colors.light.border,
  },
  notesText: {
    ...Typography.caption,
    color: Colors.light.textTertiary,
    marginLeft: Spacing.xs,
    flex: 1,
  },
});
