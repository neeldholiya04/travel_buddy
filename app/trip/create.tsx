import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Platform,
  Alert,
  Image, 
} from 'react-native';
import { useRouter } from 'expo-router';
import DateTimePicker from '@react-native-community/datetimepicker';
import { Ionicons } from '@expo/vector-icons';
import { useTripStore } from '../../store/tripStore';
import { Colors, Spacing, Typography, BorderRadius } from '../../constants/theme';
import { Input } from '../../components/ui/Input';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import { Validation } from '../../utils/validation';
import { DateHelpers } from '../../utils/dateHelpers';
import { ImageService } from '../../services/image.service';
import { POPULAR_CURRENCIES, DEFAULT_CURRENCY } from '../../constants/categories';
import { Trip, CreateTripForm } from '../../types';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export default function CreateTripScreen() {
  const router = useRouter();
  const { addTrip } = useTripStore();
  const insets = useSafeAreaInsets();

  const [formData, setFormData] = useState<CreateTripForm>({
    name: '',
    destination: '',
    startDate: new Date(),
    endDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), 
    budget: '',
    currency: DEFAULT_CURRENCY,
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [showStartDatePicker, setShowStartDatePicker] = useState(false);
  const [showEndDatePicker, setShowEndDatePicker] = useState(false);
  const [showCurrencyPicker, setShowCurrencyPicker] = useState(false);
  const [coverImage, setCoverImage] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleInputChange = (field: keyof CreateTripForm, value: any) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    
    if (errors[field]) {
      setErrors((prev) => {
        const newErrors = { ...prev };
        delete newErrors[field];
        return newErrors;
      });
    }
  };

  const handleStartDateChange = (event: any, selectedDate?: Date) => {
    setShowStartDatePicker(Platform.OS === 'ios');
    if (selectedDate) {
      handleInputChange('startDate', selectedDate);
      
      if (formData.endDate < selectedDate) {
        handleInputChange('endDate', new Date(selectedDate.getTime() + 7 * 24 * 60 * 60 * 1000));
      }
    }
  };

  const handleEndDateChange = (event: any, selectedDate?: Date) => {
    setShowEndDatePicker(Platform.OS === 'ios');
    if (selectedDate) {
      handleInputChange('endDate', selectedDate);
    }
  };

  const handlePickCoverImage = async () => {
    const image = await ImageService.pickImage();
    if (image) {
      setCoverImage(image.uri);
    }
  };

  const handleSubmit = async () => {
    
    const validation = Validation.validateTrip(formData);
    if (!validation.isValid) {
      setErrors(validation.errors);
      Alert.alert('Validation Error', 'Please fix the errors in the form');
      return;
    }

    setLoading(true);

    try {
      const newTrip: Trip = {
        id: `trip-${Date.now()}`,
        name: formData.name.trim(),
        destination: formData.destination.trim(),
        startDate: DateHelpers.toISOString(formData.startDate),
        endDate: DateHelpers.toISOString(formData.endDate),
        coverImage: coverImage || undefined,
        budget: parseFloat(formData.budget) || 0,
        currency: formData.currency,
        itinerary: [],
        expenses: [],
        images: coverImage ? [coverImage] : [],
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };

      await addTrip(newTrip);
      Alert.alert('Success', 'Trip created successfully!', [
        { text: 'OK', onPress: () => router.back() },
      ]);
    } catch (error) {
      Alert.alert('Error', 'Failed to create trip. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {}
        <View style={styles.header}>
          <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
            <Ionicons name="arrow-back" size={24} color={Colors.light.text} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Create New Trip</Text>
          <View style={{ width: 24 }} />
        </View>

        {}
        <TouchableOpacity style={styles.coverImageContainer} onPress={handlePickCoverImage}>
          {coverImage ? (
            <View style={styles.coverImageWrapper}>
              {}
              <Image 
                source={{ uri: coverImage }} 
                style={styles.coverImage} 
              />
              {}
              <View style={styles.changeImageOverlay}>
                <Ionicons name="camera" size={24} color={Colors.light.background} />
                <Text style={styles.changeImageText}>Change Image</Text>
              </View>
            </View>
          ) : (
            <View style={styles.placeholderImage}>
              <Ionicons name="camera-outline" size={48} color={Colors.light.textSecondary} />
              <Text style={styles.placeholderText}>Add Cover Photo</Text>
            </View>
          )}
        </TouchableOpacity>

        <Card style={styles.formCard}>
          {}
          <Input
            label="Trip Name"
            placeholder="e.g., Summer Europe Trip"
            value={formData.name}
            onChangeText={(text) => handleInputChange('name', text)}
            error={errors.name}
            required
            leftIcon={<Ionicons name="flag-outline" size={20} color={Colors.light.textSecondary} />}
          />

          {}
          <Input
            label="Destination"
            placeholder="e.g., Paris, France"
            value={formData.destination}
            onChangeText={(text) => handleInputChange('destination', text)}
            error={errors.destination}
            required
            leftIcon={
              <Ionicons name="location-outline" size={20} color={Colors.light.textSecondary} />
            }
          />

          {}
          <View>
            <Text style={styles.label}>
              Start Date <Text style={styles.required}>*</Text>
            </Text>
            <TouchableOpacity
              style={[styles.dateInput, errors.startDate && styles.dateInputError]}
              onPress={() => setShowStartDatePicker(true)}
            >
              <Ionicons name="calendar-outline" size={20} color={Colors.light.textSecondary} />
              <Text style={styles.dateText}>
                {DateHelpers.formatDate(formData.startDate, 'long')}
              </Text>
            </TouchableOpacity>
            {errors.startDate && <Text style={styles.errorText}>{errors.startDate}</Text>}
          </View>

          {showStartDatePicker && (
            <DateTimePicker
              value={formData.startDate}
              mode="date"
              display="default"
              onChange={handleStartDateChange}
              minimumDate={new Date()}
            />
          )}

          {}
          <View style={styles.inputContainer}>
            <Text style={styles.label}>
              End Date <Text style={styles.required}>*</Text>
            </Text>
            <TouchableOpacity
              style={[styles.dateInput, errors.endDate && styles.dateInputError]}
              onPress={() => setShowEndDatePicker(true)}
            >
              <Ionicons name="calendar-outline" size={20} color={Colors.light.textSecondary} />
              <Text style={styles.dateText}>
                {DateHelpers.formatDate(formData.endDate, 'long')}
              </Text>
            </TouchableOpacity>
            {errors.endDate && <Text style={styles.errorText}>{errors.endDate}</Text>}
            <Text style={styles.hint}>
              Duration: {DateHelpers.getDaysBetween(formData.startDate, formData.endDate) + 1} days
            </Text>
          </View>

          {showEndDatePicker && (
            <DateTimePicker
              value={formData.endDate}
              mode="date"
              display="default"
              onChange={handleEndDateChange}
              minimumDate={formData.startDate}
            />
          )}

          {}
          <View style={styles.inputContainer}>
            <Text style={styles.label}>
              Currency <Text style={styles.required}>*</Text>
            </Text>
            <TouchableOpacity
              style={styles.currencySelector}
              onPress={() => setShowCurrencyPicker(!showCurrencyPicker)}
            >
              <Text style={styles.currencyText}>
                {POPULAR_CURRENCIES.find((c) => c.code === formData.currency)?.name ||
                  formData.currency}
              </Text>
              <Ionicons
                name={showCurrencyPicker ? 'chevron-up' : 'chevron-down'}
                size={20}
                color={Colors.light.textSecondary}
              />
            </TouchableOpacity>
            {showCurrencyPicker && (
              <ScrollView style={styles.currencyList} nestedScrollEnabled>
                {POPULAR_CURRENCIES.map((currency) => (
                  <TouchableOpacity
                    key={currency.code}
                    style={styles.currencyItem}
                    onPress={() => {
                      handleInputChange('currency', currency.code);
                      setShowCurrencyPicker(false);
                    }}
                  >
                    <Text style={styles.currencyItemText}>
                      {currency.symbol} {currency.name} ({currency.code})
                    </Text>
                    {formData.currency === currency.code && (
                      <Ionicons name="checkmark" size={20} color={Colors.light.primary} />
                    )}
                  </TouchableOpacity>
                ))}
              </ScrollView>
            )}
          </View>

          {}
          <Input
            label="Budget (Optional)"
            placeholder="0.00"
            value={formData.budget}
            onChangeText={(text) => handleInputChange('budget', Validation.formatCurrencyInput(text))}
            error={errors.budget}
            keyboardType="numeric"
            leftIcon={
              <Text style={styles.currencySymbol}>
                {POPULAR_CURRENCIES.find((c) => c.code === formData.currency)?.symbol || '$'}
              </Text>
            }
            hint="Set a budget to track your expenses"
          />
        </Card>

        {}
        <Button
          title="Create Trip"
          onPress={handleSubmit}
          loading={loading}
          style={styles.submitButton}
          fullWidth
        />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.light.background,
  },
  scrollContent: {
    paddingBottom: Spacing.xxl,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.md,
    paddingTop: 0,
  },
  backButton: {
    padding: Spacing.xs,
  },
  headerTitle: {
    ...Typography.h3,
    color: Colors.light.text,
  },
  coverImageContainer: {
    height: 200,
    marginHorizontal: Spacing.lg,
    marginBottom: Spacing.lg,
    borderRadius: BorderRadius.lg,
    overflow: 'hidden',
  },
  coverImageWrapper: {
    flex: 1,
    position: 'relative',
  },
  coverImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  changeImageOverlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.6)',
    padding: Spacing.sm,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  changeImageText: {
    ...Typography.bodySmall,
    color: Colors.light.background,
    marginLeft: Spacing.xs,
    fontWeight: '600',
  },
  placeholderImage: {
    flex: 1,
    backgroundColor: Colors.light.surfaceVariant,
    justifyContent: 'center',
    alignItems: 'center',
  },
  placeholderText: {
    ...Typography.body,
    color: Colors.light.textSecondary,
    marginTop: Spacing.sm,
  },
  formCard: {
    marginHorizontal: Spacing.lg,
    marginBottom: Spacing.lg,
  },
  inputContainer: {
    marginBottom: Spacing.md,
  },
  label: {
    ...Typography.bodySmall,
    fontWeight: '600',
    color: Colors.light.text,
    marginBottom: Spacing.xs,
  },
  required: {
    color: Colors.light.error,
  },
  dateInput: {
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
  dateInputError: {
    borderColor: Colors.light.error,
  },
  dateText: {
    ...Typography.body,
    color: Colors.light.text,
    marginLeft: Spacing.sm,
    flex: 1,
  },
  currencySelector: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: Colors.light.surface,
    borderRadius: BorderRadius.md,
    borderWidth: 1,
    borderColor: Colors.light.border,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    minHeight: 48,
  },
  currencyText: {
    ...Typography.body,
    color: Colors.light.text,
  },
  currencyList: {
    marginTop: Spacing.xs,
    backgroundColor: Colors.light.surface,
    borderRadius: BorderRadius.md,
    borderWidth: 1,
    borderColor: Colors.light.border,
    maxHeight: 200,
  },
  currencyItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: Colors.light.border,
  },
  currencyItemText: {
    ...Typography.body,
    color: Colors.light.text,
  },
  currencySymbol: {
    ...Typography.body,
    color: Colors.light.textSecondary,
    fontWeight: '600',
  },
  errorText: {
    ...Typography.caption,
    color: Colors.light.error,
    marginTop: Spacing.xs,
  },
  hint: {
    ...Typography.caption,
    color: Colors.light.textSecondary,
    marginTop: Spacing.xs,
  },
  submitButton: {
    marginHorizontal: Spacing.lg,
  },
});
