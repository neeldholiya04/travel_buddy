import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import DateTimePicker from '@react-native-community/datetimepicker';
import { Colors, Spacing, Typography, BorderRadius } from '../../constants/theme';
import { Input } from '../ui/Input';
import { Button } from '../ui/Button';
import { EXPENSE_CATEGORIES } from '../../constants/categories';
import { Validation } from '../../utils/validation';
import { DateHelpers } from '../../utils/dateHelpers';
import { CurrencyService } from '../../services/currency.service';
import { Expense, ExpenseCategory, CreateExpenseForm } from '../../types';

interface ExpenseFormProps {
  onSubmit: (data: Expense) => void;
  onCancel: () => void;
  initialData?: Expense;
  currency: string;
}

export const ExpenseForm: React.FC<ExpenseFormProps> = ({
  onSubmit,
  onCancel,
  initialData,
  currency,
}) => {
  const [formData, setFormData] = useState<CreateExpenseForm>({
    title: initialData?.title || '',
    amount: initialData?.amount.toString() || '',
    category: initialData?.category || 'food',
    date: initialData ? new Date(initialData.date) : new Date(),
    notes: initialData?.notes || '',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [showDatePicker, setShowDatePicker] = useState(false);

  const handleSubmit = () => {
    const validation = Validation.validateExpense(formData);
    if (!validation.isValid) {
      setErrors(validation.errors);
      return;
    }

    const expenseData: Expense = {
      id: initialData?.id || `expense-${Date.now()}`,
      title: formData.title.trim(),
      amount: parseFloat(formData.amount),
      category: formData.category,
      date: DateHelpers.toISOString(formData.date),
      notes: formData.notes.trim(),
      currency: currency,
    };

    onSubmit(expenseData);
  };

  return (
    <View style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <Input
          label="Title"
          placeholder="e.g., Dinner at restaurant"
          value={formData.title}
          onChangeText={(text) => {
            setFormData((prev) => ({ ...prev, title: text }));
            if (errors.title) {
              setErrors((prev) => ({ ...prev, title: '' }));
            }
          }}
          error={errors.title}
          required
        />

        <Input
          label="Amount"
          placeholder="0.00"
          value={formData.amount}
          onChangeText={(text) => {
            setFormData((prev) => ({
              ...prev,
              amount: Validation.formatCurrencyInput(text),
            }));
            if (errors.amount) {
              setErrors((prev) => ({ ...prev, amount: '' }));
            }
          }}
          error={errors.amount}
          keyboardType="numeric"
          required
          leftIcon={
            <Text style={styles.currencySymbol}>
              {CurrencyService.getCurrencySymbol(currency)}
            </Text>
          }
        />

        <View style={styles.inputContainer}>
          <Text style={styles.label}>
            Category <Text style={styles.required}>*</Text>
          </Text>
          <View style={styles.categoryGrid}>
            {Object.entries(EXPENSE_CATEGORIES).map(([key, config]) => (
              <TouchableOpacity
                key={key}
                style={[
                  styles.categoryOption,
                  formData.category === key && styles.categoryOptionActive,
                  { borderColor: config.color },
                ]}
                onPress={() =>
                  setFormData((prev) => ({ ...prev, category: key as ExpenseCategory }))
                }
              >
                <Text style={styles.categoryEmoji}>{config.emoji}</Text>
                <Text style={styles.categoryLabel}>{config.label}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        <View style={styles.inputContainer}>
          <Text style={styles.label}>
            Date <Text style={styles.required}>*</Text>
          </Text>
          <TouchableOpacity style={styles.dateInput} onPress={() => setShowDatePicker(true)}>
            <Ionicons name="calendar-outline" size={20} color={Colors.light.textSecondary} />
            <Text style={styles.dateText}>
              {DateHelpers.formatDate(formData.date, 'long')}
            </Text>
          </TouchableOpacity>
          {showDatePicker && (
            <DateTimePicker
              value={formData.date}
              mode="date"
              display="default"
              onChange={(event, date) => {
                setShowDatePicker(false);
                if (date) {
                  setFormData((prev) => ({ ...prev, date }));
                }
              }}
              maximumDate={new Date()}
            />
          )}
        </View>

        <Input
          label="Notes (Optional)"
          placeholder="Add any additional details"
          value={formData.notes}
          onChangeText={(text) => setFormData((prev) => ({ ...prev, notes: text }))}
          multiline
          numberOfLines={3}
        />

        <View style={styles.actions}>
          <Button
            title="Cancel"
            onPress={onCancel}
            variant="outline"
            style={styles.button}
          />
          <Button
            title={initialData ? 'Update' : 'Add'}
            onPress={handleSubmit}
            style={styles.button}
          />
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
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
  currencySymbol: {
    ...Typography.body,
    color: Colors.light.textSecondary,
    fontWeight: '600',
  },
  categoryGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginHorizontal: -Spacing.xs,
  },
  categoryOption: {
    width: '31%',
    aspectRatio: 1,
    borderWidth: 2,
    borderColor: Colors.light.border,
    borderRadius: BorderRadius.lg,
    justifyContent: 'center',
    alignItems: 'center',
    margin: '1%',
  },
  categoryOptionActive: {
    backgroundColor: Colors.light.primaryLight + '20',
    borderColor: Colors.light.primary,
  },
  categoryEmoji: {
    fontSize: 32,
    marginBottom: Spacing.xs,
  },
  categoryLabel: {
    ...Typography.caption,
    color: Colors.light.text,
    textAlign: 'center',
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
  dateText: {
    ...Typography.body,
    color: Colors.light.text,
    marginLeft: Spacing.sm,
    flex: 1,
  },
  actions: {
    flexDirection: 'row',
    marginTop: Spacing.lg,
  },
  button: {
    flex: 1,
    marginHorizontal: Spacing.xs,
  },
});
