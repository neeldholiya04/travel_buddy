import React, { useState, useEffect } from 'react';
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
import { EXPENSE_CATEGORIES } from '../../constants/categories';
import { Validation } from '../../utils/validation';
import { DateHelpers } from '../../utils/dateHelpers';
import { CurrencyService } from '../../services/currency.service';
import { Expense, ExpenseCategory, CreateExpenseForm } from '../../types';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export default function ExpensesScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams();
  const { getTrip, addExpense, updateExpense, deleteExpense } = useTripStore();
  const insets = useSafeAreaInsets();
  
  const trip = getTrip(id as string);
  const [showModal, setShowModal] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<ExpenseCategory | null>(null);
  const [editingExpense, setEditingExpense] = useState<Expense | null>(null);
  
  const [formData, setFormData] = useState<CreateExpenseForm>({
    title: '',
    amount: '',
    category: 'food',
    date: new Date(),
    notes: '',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [showDatePicker, setShowDatePicker] = useState(false);

  if (!trip) {
    return (
      <View style={styles.container}>
        <Text style={styles.errorText}>Trip not found</Text>
      </View>
    );
  }

  const totalExpenses = trip.expenses.reduce((sum, exp) => sum + exp.amount, 0);
  const budgetPercentage = trip.budget > 0 ? (totalExpenses / trip.budget) * 100 : 0;

  const expensesByCategory = trip.expenses.reduce((acc, expense) => {
    if (!acc[expense.category]) {
      acc[expense.category] = 0;
    }
    acc[expense.category] += expense.amount;
    return acc;
  }, {} as Record<string, number>);

  const filteredExpenses = selectedCategory
    ? trip.expenses.filter((exp) => exp.category === selectedCategory)
    : trip.expenses;

  const handleOpenModal = (expense?: Expense) => {
    if (expense) {
      setEditingExpense(expense);
      setFormData({
        title: expense.title,
        amount: expense.amount.toString(),
        category: expense.category,
        date: new Date(expense.date),
        notes: expense.notes || '',
      });
    } else {
      setEditingExpense(null);
      setFormData({
        title: '',
        amount: '',
        category: 'food',
        date: new Date(),
        notes: '',
      });
    }
    setErrors({});
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setEditingExpense(null);
    setFormData({
      title: '',
      amount: '',
      category: 'food',
      date: new Date(),
      notes: '',
    });
    setErrors({});
  };

  const handleSubmit = async () => {
    const validation = Validation.validateExpense(formData);
    if (!validation.isValid) {
      setErrors(validation.errors);
      return;
    }

    try {
      const expenseData: Expense = {
        id: editingExpense?.id || `expense-${Date.now()}`,
        title: formData.title.trim(),
        amount: parseFloat(formData.amount),
        category: formData.category,
        date: DateHelpers.toISOString(formData.date),
        notes: formData.notes.trim(),
        currency: trip.currency,
      };

      if (editingExpense) {
        await updateExpense(trip.id, editingExpense.id, expenseData);
      } else {
        await addExpense(trip.id, expenseData);
      }

      handleCloseModal();
    } catch (error) {
      Alert.alert('Error', 'Failed to save expense');
    }
  };

  const handleDelete = (expenseId: string) => {
    Alert.alert(
      'Delete Expense',
      'Are you sure you want to delete this expense?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: async () => {
            await deleteExpense(trip.id, expenseId);
          },
        },
      ]
    );
  };

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      {}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color={Colors.light.text} />
        </TouchableOpacity>
        <View style={styles.headerText}>
          <Text style={styles.headerTitle}>Expenses</Text>
          <Text style={styles.headerSubtitle}>{trip.name}</Text>
        </View>
        <TouchableOpacity onPress={() => handleOpenModal()} style={styles.addButton}>
          <Ionicons name="add" size={24} color={Colors.light.primary} />
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {}
        <Card style={styles.summaryCard} variant="elevated">
          <View style={styles.summaryHeader}>
            <View>
              <Text style={styles.summaryLabel}>Total Spent</Text>
              <Text style={styles.summaryAmount}>
                {CurrencyService.formatCurrency(totalExpenses, trip.currency)}
              </Text>
            </View>
            {trip.budget > 0 && (
              <View style={styles.budgetBadge}>
                <Text style={styles.budgetText}>
                  {budgetPercentage.toFixed(0)}% of budget
                </Text>
              </View>
            )}
          </View>
          
          {trip.budget > 0 && (
            <>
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
              <Text style={styles.budgetRemaining}>
                {budgetPercentage > 100
                  ? `Over budget by ${CurrencyService.formatCurrency(totalExpenses - trip.budget, trip.currency)}`
                  : `${CurrencyService.formatCurrency(trip.budget - totalExpenses, trip.currency)} remaining`}
              </Text>
            </>
          )}
        </Card>

        {}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>By Category</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            <TouchableOpacity
              style={[
                styles.categoryChip,
                !selectedCategory && styles.categoryChipActive,
              ]}
              onPress={() => setSelectedCategory(null)}
            >
              <Text
                style={[
                  styles.categoryChipText,
                  !selectedCategory && styles.categoryChipTextActive,
                ]}
              >
                All
              </Text>
            </TouchableOpacity>
            {Object.entries(EXPENSE_CATEGORIES).map(([key, config]) => {
              const amount = expensesByCategory[key] || 0;
              const isActive = selectedCategory === key;
              
              return (
                <TouchableOpacity
                  key={key}
                  style={[
                    styles.categoryChip,
                    isActive && styles.categoryChipActive,
                    { borderColor: config.color },
                  ]}
                  onPress={() => setSelectedCategory(key as ExpenseCategory)}
                >
                  <Text style={styles.categoryEmoji}>{config.emoji}</Text>
                  <View style={styles.categoryChipInfo}>
                    <Text
                      style={[
                        styles.categoryChipText,
                        isActive && styles.categoryChipTextActive,
                      ]}
                    >
                      {config.label}
                    </Text>
                    {amount > 0 && (
                      <Text
                        style={[
                          styles.categoryAmount,
                          isActive && styles.categoryAmountActive,
                        ]}
                      >
                        {CurrencyService.formatCurrency(amount, trip.currency)}
                      </Text>
                    )}
                  </View>
                </TouchableOpacity>
              );
            })}
          </ScrollView>
        </View>

        {}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>
            {selectedCategory
              ? `${EXPENSE_CATEGORIES[selectedCategory].label} Expenses`
              : 'All Expenses'}
          </Text>
          {filteredExpenses.length === 0 ? (
            <Card style={styles.emptyCard}>
              <Ionicons name="wallet-outline" size={48} color={Colors.light.textTertiary} />
              <Text style={styles.emptyTitle}>No expenses yet</Text>
              <Text style={styles.emptyText}>
                Start tracking your expenses to stay on budget
              </Text>
              <Button
                title="Add First Expense"
                onPress={() => handleOpenModal()}
                style={styles.emptyButton}
              />
            </Card>
          ) : (
            filteredExpenses
              .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
              .map((expense) => {
                const category = EXPENSE_CATEGORIES[expense.category];
                return (
                  <Card key={expense.id} style={styles.expenseCard}>
                    <TouchableOpacity
                      style={styles.expenseContent}
                      onPress={() => handleOpenModal(expense)}
                    >
                      <View
                        style={[
                          styles.expenseIcon,
                          { backgroundColor: category.color + '20' },
                        ]}
                      >
                        <Text style={styles.expenseEmoji}>{category.emoji}</Text>
                      </View>
                      <View style={styles.expenseInfo}>
                        <Text style={styles.expenseTitle}>{expense.title}</Text>
                        <Text style={styles.expenseDate}>
                          {DateHelpers.formatDate(expense.date, 'short')}
                        </Text>
                        {expense.notes && (
                          <Text style={styles.expenseNotes} numberOfLines={1}>
                            {expense.notes}
                          </Text>
                        )}
                      </View>
                      <View style={styles.expenseRight}>
                        <Text style={styles.expenseAmount}>
                          {CurrencyService.formatCurrency(expense.amount, trip.currency)}
                        </Text>
                        <TouchableOpacity
                          onPress={() => handleDelete(expense.id)}
                          style={styles.deleteButton}
                        >
                          <Ionicons name="trash-outline" size={18} color={Colors.light.error} />
                        </TouchableOpacity>
                      </View>
                    </TouchableOpacity>
                  </Card>
                );
              })
          )}
        </View>

        <View style={{ height: 100 }} />
      </ScrollView>

      {}
      <Modal
        visible={showModal}
        animationType="slide"
        transparent={true}
        onRequestClose={handleCloseModal}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>
                {editingExpense ? 'Edit Expense' : 'Add Expense'}
              </Text>
              <TouchableOpacity onPress={handleCloseModal}>
                <Ionicons name="close" size={24} color={Colors.light.text} />
              </TouchableOpacity>
            </View>

            <ScrollView showsVerticalScrollIndicator={false}>
              <Input
                label="Title"
                placeholder="e.g., Dinner at restaurant"
                value={formData.title}
                onChangeText={(text) =>
                  setFormData((prev) => ({ ...prev, title: text }))
                }
                error={errors.title}
                required
              />

              <Input
                label="Amount"
                placeholder="0.00"
                value={formData.amount}
                onChangeText={(text) =>
                  setFormData((prev) => ({
                    ...prev,
                    amount: Validation.formatCurrencyInput(text),
                  }))
                }
                error={errors.amount}
                keyboardType="numeric"
                required
                leftIcon={
                  <Text style={styles.currencySymbol}>
                    {CurrencyService.getCurrencySymbol(trip.currency)}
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
                      <Text style={styles.categoryOptionEmoji}>{config.emoji}</Text>
                      <Text style={styles.categoryOptionText}>{config.label}</Text>
                    </TouchableOpacity>
                  ))}
                </View>
                {errors.category && (
                  <Text style={styles.errorText}>{errors.category}</Text>
                )}
              </View>

              <View style={styles.inputContainer}>
                <Text style={styles.label}>
                  Date <Text style={styles.required}>*</Text>
                </Text>
                <TouchableOpacity
                  style={styles.dateInput}
                  onPress={() => setShowDatePicker(true)}
                >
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
                onChangeText={(text) =>
                  setFormData((prev) => ({ ...prev, notes: text }))
                }
                multiline
                numberOfLines={3}
              />

              <View style={styles.modalActions}>
                <Button
                  title="Cancel"
                  onPress={handleCloseModal}
                  variant="outline"
                  style={styles.modalButton}
                />
                <Button
                  title={editingExpense ? 'Update' : 'Add'}
                  onPress={handleSubmit}
                  style={styles.modalButton}
                />
              </View>
            </ScrollView>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.light.background,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: Colors.light.border,
  },
  backButton: {
    padding: Spacing.xs,
  },
  headerText: {
    flex: 1,
    marginLeft: Spacing.md,
  },
  headerTitle: {
    ...Typography.h3,
    color: Colors.light.text,
  },
  headerSubtitle: {
    ...Typography.bodySmall,
    color: Colors.light.textSecondary,
  },
  addButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: Colors.light.primaryLight + '20',
    justifyContent: 'center',
    alignItems: 'center',
  },
  summaryCard: {
    margin: Spacing.lg,
  },
  summaryHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: Spacing.md,
  },
  summaryLabel: {
    ...Typography.bodySmall,
    color: Colors.light.textSecondary,
    marginBottom: Spacing.xs,
  },
  summaryAmount: {
    ...Typography.h2,
    color: Colors.light.text,
  },
  budgetBadge: {
    backgroundColor: Colors.light.primaryLight + '20',
    paddingHorizontal: Spacing.sm,
    paddingVertical: Spacing.xs,
    borderRadius: BorderRadius.full,
  },
  budgetText: {
    ...Typography.caption,
    color: Colors.light.primary,
    fontWeight: '600',
  },
  progressBar: {
    height: 8,
    backgroundColor: Colors.light.surfaceVariant,
    borderRadius: BorderRadius.full,
    overflow: 'hidden',
    marginBottom: Spacing.sm,
  },
  progressFill: {
    height: '100%',
    borderRadius: BorderRadius.full,
  },
  budgetRemaining: {
    ...Typography.bodySmall,
    color: Colors.light.textSecondary,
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
  categoryChip: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderRadius: BorderRadius.full,
    borderWidth: 2,
    borderColor: Colors.light.border,
    backgroundColor: Colors.light.surface,
    marginLeft: Spacing.lg,
    marginBottom: Spacing.md,
  },
  categoryChipActive: {
    backgroundColor: Colors.light.primary,
    borderColor: Colors.light.primary,
  },
  categoryEmoji: {
    fontSize: 20,
    marginRight: Spacing.xs,
  },
  categoryChipInfo: {
    alignItems: 'flex-start',
  },
  categoryChipText: {
    ...Typography.bodySmall,
    color: Colors.light.text,
    fontWeight: '600',
  },
  categoryChipTextActive: {
    color: Colors.light.background,
  },
  categoryAmount: {
    ...Typography.caption,
    color: Colors.light.textSecondary,
  },
  categoryAmountActive: {
    color: Colors.light.background,
  },
  expenseCard: {
    marginHorizontal: Spacing.lg,
    marginBottom: Spacing.md,
  },
  expenseContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  expenseIcon: {
    width: 48,
    height: 48,
    borderRadius: BorderRadius.md,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: Spacing.md,
  },
  expenseEmoji: {
    fontSize: 24,
  },
  expenseInfo: {
    flex: 1,
  },
  expenseTitle: {
    ...Typography.body,
    fontWeight: '600',
    color: Colors.light.text,
  },
  expenseDate: {
    ...Typography.caption,
    color: Colors.light.textSecondary,
    marginTop: Spacing.xs,
  },
  expenseNotes: {
    ...Typography.caption,
    color: Colors.light.textTertiary,
    marginTop: Spacing.xs,
  },
  expenseRight: {
    alignItems: 'flex-end',
  },
  expenseAmount: {
    ...Typography.body,
    fontWeight: '700',
    color: Colors.light.text,
  },
  deleteButton: {
    marginTop: Spacing.sm,
    padding: Spacing.xs,
  },
  emptyCard: {
    marginHorizontal: Spacing.lg,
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
    textAlign: 'center',
    marginTop: Spacing.xs,
  },
  emptyButton: {
    marginTop: Spacing.lg,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: Colors.light.background,
    borderTopLeftRadius: BorderRadius.xxl,
    borderTopRightRadius: BorderRadius.xxl,
    padding: Spacing.lg,
    maxHeight: '90%',
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.lg,
  },
  modalTitle: {
    ...Typography.h3,
    color: Colors.light.text,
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
    marginTop: Spacing.xs,
  },
  categoryOption: {
    width: '31%',
    aspectRatio: 1,
    borderWidth: 2,
    borderColor: Colors.light.border,
    borderRadius: BorderRadius.lg,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: '3.5%',
    marginBottom: Spacing.sm,
  },
  categoryOptionActive: {
    backgroundColor: Colors.light.primaryLight + '20',
  },
  categoryOptionEmoji: {
    fontSize: 32,
    marginBottom: Spacing.xs,
  },
  categoryOptionText: {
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
  errorText: {
    ...Typography.caption,
    color: Colors.light.error,
    marginTop: Spacing.xs,
  },
  modalActions: {
    flexDirection: 'row',
    marginTop: Spacing.lg,
  },
  modalButton: {
    flex: 1,
    marginHorizontal: Spacing.xs,
  },
  errorText: {
    ...Typography.h3,
    color: Colors.light.error,
    textAlign: 'center',
    marginTop: Spacing.xxl,
  },
});

