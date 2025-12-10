import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Modal,
  Alert,
} from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import DateTimePicker from '@react-native-community/datetimepicker';
import { useTripStore } from '../../store/tripStore';
import { Colors, Spacing, Typography, BorderRadius } from '../../constants/theme';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { DateHelpers } from '../../utils/dateHelpers';
import { Activity, CreateActivityForm } from '../../types';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export default function ItineraryScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams();
  const { getTrip, addActivity, updateActivity, deleteActivity } = useTripStore();
  const insets = useSafeAreaInsets();
  
  const trip = getTrip(id as string);
  const [selectedDate, setSelectedDate] = useState<string>(
    trip ? trip.startDate : new Date().toISOString()
  );
  const [showModal, setShowModal] = useState(false);
  const [editingActivity, setEditingActivity] = useState<Activity | null>(null);
  
  const [formData, setFormData] = useState<CreateActivityForm>({
    title: '',
    description: '',
    startTime: new Date(),
    endTime: new Date(Date.now() + 3600000),
    location: '',
    notes: '',
  });

  if (!trip) {
    return <View style={styles.container}><Text>Trip not found</Text></View>;
  }

  const dateRange = DateHelpers.getDateRange(trip.startDate, trip.endDate);
  const selectedDayItinerary = trip.itinerary.find(
    (day) => day.date === DateHelpers.toISOString(DateHelpers.startOfDay(selectedDate))
  );

  const activities = selectedDayItinerary?.activities || [];

  const handleOpenModal = (activity?: Activity) => {
    if (activity) {
      setEditingActivity(activity);
      setFormData({
        title: activity.title,
        description: activity.description,
        startTime: new Date(activity.startTime),
        endTime: new Date(activity.endTime),
        location: activity.location || '',
        notes: activity.notes || '',
      });
    } else {
      setEditingActivity(null);
      setFormData({
        title: '',
        description: '',
        startTime: new Date(selectedDate),
        endTime: new Date(new Date(selectedDate).getTime() + 3600000),
        location: '',
        notes: '',
      });
    }
    setShowModal(true);
  };

  const handleSubmit = async () => {
    if (!formData.title.trim()) {
      Alert.alert('Error', 'Please enter an activity title');
      return;
    }

    const activityData: Activity = {
      id: editingActivity?.id || `activity-${Date.now()}`,
      title: formData.title.trim(),
      description: formData.description.trim(),
      startTime: DateHelpers.toISOString(formData.startTime),
      endTime: DateHelpers.toISOString(formData.endTime),
      location: formData.location.trim(),
      notes: formData.notes.trim(),
    };

    try {
      if (editingActivity) {
        await updateActivity(trip.id, DateHelpers.toISOString(DateHelpers.startOfDay(selectedDate)), editingActivity.id, activityData);
      } else {
        await addActivity(trip.id, DateHelpers.toISOString(DateHelpers.startOfDay(selectedDate)), activityData);
      }
      setShowModal(false);
    } catch (error) {
      Alert.alert('Error', 'Failed to save activity');
    }
  };

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={24} color={Colors.light.text} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Itinerary</Text>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.dateScroll}>
        {dateRange.map((date, index) => {
          const dateStr = DateHelpers.toISOString(date);
          const isSelected = DateHelpers.toISOString(DateHelpers.startOfDay(selectedDate)) === 
                            DateHelpers.toISOString(DateHelpers.startOfDay(dateStr));
          
          return (
            <TouchableOpacity
              key={index}
              style={[styles.dateChip, isSelected && styles.dateChipActive]}
              onPress={() => setSelectedDate(dateStr)}
            >
              <Text style={[styles.dateDay, isSelected && styles.dateDayActive]}>
                {DateHelpers.getShortDayOfWeek(date)}
              </Text>
              <Text style={[styles.dateNumber, isSelected && styles.dateNumberActive]}>
                {date.getDate()}
              </Text>
            </TouchableOpacity>
          );
        })}
      </ScrollView>

      <ScrollView style={styles.content}>
        <View style={styles.selectedDate}>
          <Text style={styles.selectedDateText}>
            {DateHelpers.formatDate(selectedDate, 'full')}
          </Text>
          <Button
            title="Add Activity"
            onPress={() => handleOpenModal()}
            size="small"
          />
        </View>

        {activities.length === 0 ? (
          <Card style={styles.emptyCard}>
            <Ionicons name="calendar-outline" size={48} color={Colors.light.textTertiary} />
            <Text style={styles.emptyTitle}>No activities planned</Text>
            <Text style={styles.emptyText}>Add your first activity for this day</Text>
          </Card>
        ) : (
          activities
            .sort((a, b) => new Date(a.startTime).getTime() - new Date(b.startTime).getTime())
            .map((activity, index) => (
              <Card key={activity.id} style={styles.activityCard}>
                <View style={styles.activityTime}>
                  <Text style={styles.timeText}>{DateHelpers.formatTime(activity.startTime)}</Text>
                  <View style={styles.timeLine}>
                    <View style={styles.timeDot} />
                    {index < activities.length - 1 && <View style={styles.timeConnector} />}
                  </View>
                </View>
                <TouchableOpacity
                  style={styles.activityContent}
                  onPress={() => handleOpenModal(activity)}
                >
                  <Text style={styles.activityTitle}>{activity.title}</Text>
                  <Text style={styles.activityDescription}>{activity.description}</Text>
                  {activity.location && (
                    <View style={styles.locationRow}>
                      <Ionicons name="location-outline" size={14} color={Colors.light.textSecondary} />
                      <Text style={styles.locationText}>{activity.location}</Text>
                    </View>
                  )}
                  <View style={styles.activityFooter}>
                    <Text style={styles.duration}>
                      {DateHelpers.formatTime(activity.startTime)} - {DateHelpers.formatTime(activity.endTime)}
                    </Text>
                    <TouchableOpacity
                      onPress={() => {
                        Alert.alert('Delete Activity', 'Are you sure?', [
                          { text: 'Cancel', style: 'cancel' },
                          {
                            text: 'Delete',
                            style: 'destructive',
                            onPress: () => deleteActivity(trip.id, DateHelpers.toISOString(DateHelpers.startOfDay(selectedDate)), activity.id),
                          },
                        ]);
                      }}
                    >
                      <Ionicons name="trash-outline" size={18} color={Colors.light.error} />
                    </TouchableOpacity>
                  </View>
                </TouchableOpacity>
              </Card>
            ))
        )}
      </ScrollView>

      <Modal visible={showModal} animationType="slide" transparent>
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>{editingActivity ? 'Edit' : 'Add'} Activity</Text>
              <TouchableOpacity onPress={() => setShowModal(false)}>
                <Ionicons name="close" size={24} color={Colors.light.text} />
              </TouchableOpacity>
            </View>
            <ScrollView>
              <Input
                label="Title"
                value={formData.title}
                onChangeText={(text) => setFormData((prev) => ({ ...prev, title: text }))}
                placeholder="e.g., Visit Eiffel Tower"
                required
              />
              <Input
                label="Description"
                value={formData.description}
                onChangeText={(text) => setFormData((prev) => ({ ...prev, description: text }))}
                placeholder="What you'll do"
                multiline
                numberOfLines={3}
              />
              <Input
                label="Location"
                value={formData.location}
                onChangeText={(text) => setFormData((prev) => ({ ...prev, location: text }))}
                placeholder="Where you'll go"
              />
              <View style={styles.modalActions}>
                <Button title="Cancel" onPress={() => setShowModal(false)} variant="outline" style={{ flex: 1, marginRight: Spacing.xs }} />
                <Button title={editingActivity ? 'Update' : 'Add'} onPress={handleSubmit} style={{ flex: 1, marginLeft: Spacing.xs }} />
              </View>
            </ScrollView>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.light.background },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: Spacing.lg, paddingTop: Spacing.md },
  headerTitle: { ...Typography.h3, color: Colors.light.text },
  dateScroll: { maxHeight: 80, marginBottom: Spacing.md },
  dateChip: { width: 60, height: 70, margin: Spacing.xs, borderRadius: BorderRadius.lg, backgroundColor: Colors.light.surface, justifyContent: 'center', alignItems: 'center', borderWidth: 2, borderColor: Colors.light.border },
  dateChipActive: { backgroundColor: Colors.light.primary, borderColor: Colors.light.primary },
  dateDay: { ...Typography.caption, color: Colors.light.textSecondary },
  dateDayActive: { color: Colors.light.background },
  dateNumber: { ...Typography.h4, color: Colors.light.text, marginTop: Spacing.xs },
  dateNumberActive: { color: Colors.light.background },
  content: { flex: 1, paddingHorizontal: Spacing.lg },
  selectedDate: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: Spacing.lg },
  selectedDateText: { ...Typography.body, fontWeight: '600', color: Colors.light.text },
  activityCard: { flexDirection: 'row', marginBottom: Spacing.md },
  activityTime: { width: 60, alignItems: 'center', paddingTop: Spacing.xs },
  timeText: { ...Typography.bodySmall, fontWeight: '600', color: Colors.light.text },
  timeLine: { flex: 1, alignItems: 'center', marginTop: Spacing.xs },
  timeDot: { width: 12, height: 12, borderRadius: 6, backgroundColor: Colors.light.primary },
  timeConnector: { flex: 1, width: 2, backgroundColor: Colors.light.border, minHeight: 40 },
  activityContent: { flex: 1, paddingLeft: Spacing.md },
  activityTitle: { ...Typography.body, fontWeight: '600', color: Colors.light.text },
  activityDescription: { ...Typography.bodySmall, color: Colors.light.textSecondary, marginTop: Spacing.xs },
  locationRow: { flexDirection: 'row', alignItems: 'center', marginTop: Spacing.xs },
  locationText: { ...Typography.caption, color: Colors.light.textSecondary, marginLeft: Spacing.xs },
  activityFooter: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: Spacing.sm },
  duration: { ...Typography.caption, color: Colors.light.textTertiary },
  emptyCard: { alignItems: 'center', paddingVertical: Spacing.xxl },
  emptyTitle: { ...Typography.h4, color: Colors.light.text, marginTop: Spacing.md },
  emptyText: { ...Typography.body, color: Colors.light.textSecondary, marginTop: Spacing.xs },
  modalOverlay: { flex: 1, backgroundColor: 'rgba(0, 0, 0, 0.5)', justifyContent: 'flex-end' },
  modalContent: { backgroundColor: Colors.light.background, borderTopLeftRadius: BorderRadius.xxl, borderTopRightRadius: BorderRadius.xxl, padding: Spacing.lg, maxHeight: '90%' },
  modalHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: Spacing.lg },
  modalTitle: { ...Typography.h3, color: Colors.light.text },
  modalActions: { flexDirection: 'row', marginTop: Spacing.lg },
});
