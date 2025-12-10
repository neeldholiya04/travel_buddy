import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Activity } from '../../types';
import { Colors, Spacing, Typography, BorderRadius, Shadows } from '../../constants/theme';
import { DateHelpers } from '../../utils/dateHelpers';
import { Button } from '../ui/Button';

interface DayPlannerProps {
  date: string;
  activities: Activity[];
  onAddActivity: () => void;
  onEditActivity: (activity: Activity) => void;
  onDeleteActivity: (activityId: string) => void;
}

export const DayPlanner: React.FC<DayPlannerProps> = ({
  date,
  activities,
  onAddActivity,
  onEditActivity,
  onDeleteActivity,
}) => {
  const sortedActivities = [...activities].sort(
    (a, b) => new Date(a.startTime).getTime() - new Date(b.startTime).getTime()
  );

  return (
    <View style={styles.container}>
      {}
      <View style={styles.header}>
        <View>
          <Text style={styles.date}>{DateHelpers.formatDate(date, 'full')}</Text>
          <Text style={styles.subtitle}>
            {activities.length} {activities.length === 1 ? 'activity' : 'activities'} planned
          </Text>
        </View>
        <Button
          title="Add Activity"
          onPress={onAddActivity}
          size="small"
          icon={<Ionicons name="add" size={16} color={Colors.light.background} />}
        />
      </View>

      {}
      {sortedActivities.length > 0 ? (
        <View style={styles.timeline}>
          {sortedActivities.map((activity, index) => (
            <View key={activity.id} style={styles.activityContainer}>
              <View style={styles.timelineLeft}>
                <Text style={styles.timeText}>
                  {DateHelpers.formatTime(activity.startTime)}
                </Text>
                <View style={styles.timelineIndicator}>
                  <View style={styles.timeDot} />
                  {index < sortedActivities.length - 1 && (
                    <View style={styles.timelineConnector} />
                  )}
                </View>
              </View>

              <TouchableOpacity
                style={styles.activityCard}
                onPress={() => onEditActivity(activity)}
                activeOpacity={0.7}
              >
                <View style={styles.activityHeader}>
                  <Text style={styles.activityTitle}>{activity.title}</Text>
                  <TouchableOpacity
                    onPress={() => onDeleteActivity(activity.id)}
                    style={styles.deleteButton}
                  >
                    <Ionicons name="trash-outline" size={18} color={Colors.light.error} />
                  </TouchableOpacity>
                </View>

                <Text style={styles.activityDescription} numberOfLines={2}>
                  {activity.description}
                </Text>

                {activity.location && (
                  <View style={styles.locationRow}>
                    <Ionicons
                      name="location-outline"
                      size={14}
                      color={Colors.light.textSecondary}
                    />
                    <Text style={styles.locationText}>{activity.location}</Text>
                  </View>
                )}

                <View style={styles.activityFooter}>
                  <View style={styles.durationBadge}>
                    <Ionicons name="time-outline" size={12} color={Colors.light.primary} />
                    <Text style={styles.durationText}>
                      {DateHelpers.formatTime(activity.startTime)} -{' '}
                      {DateHelpers.formatTime(activity.endTime)}
                    </Text>
                  </View>
                </View>
              </TouchableOpacity>
            </View>
          ))}
        </View>
      ) : (
        <View style={styles.emptyState}>
          <Ionicons name="calendar-outline" size={48} color={Colors.light.textTertiary} />
          <Text style={styles.emptyTitle}>No activities yet</Text>
          <Text style={styles.emptyText}>
            Start planning your day by adding activities
          </Text>
          <Button
            title="Add First Activity"
            onPress={onAddActivity}
            style={styles.emptyButton}
          />
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.lg,
  },
  date: {
    ...Typography.h3,
    color: Colors.light.text,
  },
  subtitle: {
    ...Typography.bodySmall,
    color: Colors.light.textSecondary,
    marginTop: Spacing.xs,
  },
  timeline: {
    flex: 1,
  },
  activityContainer: {
    flexDirection: 'row',
    marginBottom: Spacing.lg,
  },
  timelineLeft: {
    width: 60,
    alignItems: 'center',
    paddingTop: Spacing.xs,
  },
  timeText: {
    ...Typography.bodySmall,
    fontWeight: '600',
    color: Colors.light.text,
    marginBottom: Spacing.sm,
  },
  timelineIndicator: {
    flex: 1,
    alignItems: 'center',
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
    minHeight: 40,
  },
  activityCard: {
    flex: 1,
    backgroundColor: Colors.light.surface,
    borderRadius: BorderRadius.lg,
    padding: Spacing.md,
    ...Shadows.small,
  },
  activityHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: Spacing.xs,
  },
  activityTitle: {
    ...Typography.body,
    fontWeight: '600',
    color: Colors.light.text,
    flex: 1,
    marginRight: Spacing.sm,
  },
  deleteButton: {
    padding: Spacing.xs,
  },
  activityDescription: {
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
  activityFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  durationBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.light.primaryLight + '20',
    paddingHorizontal: Spacing.sm,
    paddingVertical: 4,
    borderRadius: BorderRadius.sm,
  },
  durationText: {
    ...Typography.caption,
    color: Colors.light.primary,
    marginLeft: Spacing.xs,
    fontWeight: '600',
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: Spacing.xxl,
  },
  emptyTitle: {
    ...Typography.h4,
    color: Colors.light.text,
    marginTop: Spacing.md,
  },
  emptyText: {
    ...Typography.body,
    color: Colors.light.textSecondary,
    marginTop: Spacing.xs,
    textAlign: 'center',
  },
  emptyButton: {
    marginTop: Spacing.lg,
  },
});

