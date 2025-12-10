import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Expense } from '../../types';
import { Colors, Spacing, Typography, BorderRadius, Shadows } from '../../constants/theme';
import { EXPENSE_CATEGORIES } from '../../constants/categories';
import { DateHelpers } from '../../utils/dateHelpers';
import { CurrencyService } from '../../services/currency.service';

interface ExpenseCardProps {
  expense: Expense;
  onPress?: () => void;
  onDelete?: () => void;
}

export const ExpenseCard: React.FC<ExpenseCardProps> = ({ expense, onPress, onDelete }) => {
  const category = EXPENSE_CATEGORIES[expense.category];

  return (
    <TouchableOpacity
      style={styles.container}
      onPress={onPress}
      activeOpacity={0.7}
    >
      <View style={[styles.iconContainer, { backgroundColor: category.color + '20' }]}>
        <Text style={styles.emoji}>{category.emoji}</Text>
      </View>

      <View style={styles.content}>
        <View style={styles.header}>
          <Text style={styles.title}>{expense.title}</Text>
          <Text style={styles.amount}>
            {CurrencyService.formatCurrency(expense.amount, expense.currency)}
          </Text>
        </View>

        <View style={styles.metadata}>
          <View style={styles.categoryBadge}>
            <Text style={styles.categoryText}>{category.label}</Text>
          </View>
          <Text style={styles.date}>{DateHelpers.formatDate(expense.date, 'short')}</Text>
        </View>

        {expense.notes && (
          <Text style={styles.notes} numberOfLines={2}>
            {expense.notes}
          </Text>
        )}
      </View>

      {onDelete && (
        <TouchableOpacity style={styles.deleteButton} onPress={onDelete}>
          <Ionicons name="trash-outline" size={20} color={Colors.light.error} />
        </TouchableOpacity>
      )}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    backgroundColor: Colors.light.surface,
    borderRadius: BorderRadius.lg,
    padding: Spacing.md,
    marginBottom: Spacing.md,
    ...Shadows.small,
  },
  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: BorderRadius.md,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: Spacing.md,
  },
  emoji: {
    fontSize: 24,
  },
  content: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: Spacing.xs,
  },
  title: {
    ...Typography.body,
    fontWeight: '600',
    color: Colors.light.text,
    flex: 1,
    marginRight: Spacing.sm,
  },
  amount: {
    ...Typography.body,
    fontWeight: '700',
    color: Colors.light.text,
  },
  metadata: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Spacing.xs,
  },
  categoryBadge: {
    backgroundColor: Colors.light.primaryLight + '20',
    paddingHorizontal: Spacing.sm,
    paddingVertical: 2,
    borderRadius: BorderRadius.sm,
    marginRight: Spacing.sm,
  },
  categoryText: {
    ...Typography.caption,
    color: Colors.light.primary,
    fontWeight: '600',
  },
  date: {
    ...Typography.caption,
    color: Colors.light.textSecondary,
  },
  notes: {
    ...Typography.bodySmall,
    color: Colors.light.textTertiary,
    marginTop: Spacing.xs,
  },
  deleteButton: {
    padding: Spacing.xs,
    marginLeft: Spacing.sm,
  },
});
