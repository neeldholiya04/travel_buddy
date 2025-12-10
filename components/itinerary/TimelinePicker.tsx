import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Platform } from 'react-native';
import DateTimePicker from '@react-native-community/datetimepicker';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Spacing, Typography, BorderRadius } from '../../constants/theme';
import { DateHelpers } from '../../utils/dateHelpers';

interface TimelinePickerProps {
  startTime: Date;
  endTime: Date;
  onChange: (startTime: Date, endTime: Date) => void;
}

export const TimelinePicker: React.FC<TimelinePickerProps> = ({
  startTime,
  endTime,
  onChange,
}) => {
  const [showStartPicker, setShowStartPicker] = useState(false);
  const [showEndPicker, setShowEndPicker] = useState(false);

  const handleStartTimeChange = (event: any, selectedDate?: Date) => {
    setShowStartPicker(Platform.OS === 'ios');
    if (selectedDate) {
      
      if (selectedDate >= endTime) {
        const newEndTime = new Date(selectedDate.getTime() + 3600000); 
        onChange(selectedDate, newEndTime);
      } else {
        onChange(selectedDate, endTime);
      }
    }
  };

  const handleEndTimeChange = (event: any, selectedDate?: Date) => {
    setShowEndPicker(Platform.OS === 'ios');
    if (selectedDate) {
      
      if (selectedDate > startTime) {
        onChange(startTime, selectedDate);
      }
    }
  };

  const duration = Math.abs(endTime.getTime() - startTime.getTime());
  const hours = Math.floor(duration / (1000 * 60 * 60));
  const minutes = Math.floor((duration % (1000 * 60 * 60)) / (1000 * 60));

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.label}>Time</Text>
        <View style={styles.durationBadge}>
          <Ionicons name="time-outline" size={14} color={Colors.light.primary} />
          <Text style={styles.durationText}>
            {hours > 0 && `${hours}h `}
            {minutes}min
          </Text>
        </View>
      </View>

      <View style={styles.timeRow}>
        {}
        <View style={styles.timeContainer}>
          <Text style={styles.timeLabel}>Start</Text>
          <TouchableOpacity
            style={styles.timeButton}
            onPress={() => setShowStartPicker(true)}
          >
            <Ionicons name="time-outline" size={20} color={Colors.light.textSecondary} />
            <Text style={styles.timeText}>{DateHelpers.formatTime(startTime)}</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.arrowContainer}>
          <Ionicons name="arrow-forward" size={20} color={Colors.light.textTertiary} />
        </View>

        {}
        <View style={styles.timeContainer}>
          <Text style={styles.timeLabel}>End</Text>
          <TouchableOpacity
            style={styles.timeButton}
            onPress={() => setShowEndPicker(true)}
          >
            <Ionicons name="time-outline" size={20} color={Colors.light.textSecondary} />
            <Text style={styles.timeText}>{DateHelpers.formatTime(endTime)}</Text>
          </TouchableOpacity>
        </View>
      </View>

      {}
      {showStartPicker && (
        <DateTimePicker
          value={startTime}
          mode="time"
          display="default"
          onChange={handleStartTimeChange}
        />
      )}

      {showEndPicker && (
        <DateTimePicker
          value={endTime}
          mode="time"
          display="default"
          onChange={handleEndTimeChange}
          minimumDate={startTime}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: Spacing.md,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.sm,
  },
  label: {
    ...Typography.bodySmall,
    fontWeight: '600',
    color: Colors.light.text,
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
  timeRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  timeContainer: {
    flex: 1,
  },
  timeLabel: {
    ...Typography.caption,
    color: Colors.light.textSecondary,
    marginBottom: Spacing.xs,
  },
  timeButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.light.surface,
    borderRadius: BorderRadius.md,
    borderWidth: 1,
    borderColor: Colors.light.border,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    minHeight: 48,
  },
  timeText: {
    ...Typography.body,
    color: Colors.light.text,
    marginLeft: Spacing.sm,
    flex: 1,
  },
  arrowContainer: {
    paddingHorizontal: Spacing.sm,
    paddingTop: 20,
  },
});

