import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Expense } from '../../types';
import { Colors, Spacing, Typography, BorderRadius, Shadows } from '../../constants/theme';
import { EXPENSE_CATEGORIES } from '../../constants/categories';
import { CurrencyService } from '../../services/currency.service';

interface ExpenseSummaryProps {
  expenses: Expense[];
  budget: number;
  currency: string;
}

export const ExpenseSummary: React.FC<ExpenseSummaryProps> = ({
  expenses,
  budget,
  currency,
}) => {
  const totalExpenses = expenses.reduce((sum, exp) => sum + exp.amount, 0);
  const budgetPercentage = budget > 0 ? (totalExpenses / budget) * 100 : 0;

  
  const expensesByCategory = expenses.reduce((acc, expense) => {
    if (!acc[expense.category]) {
      acc[expense.category] = 0;
    }
    acc[expense.category] += expense.amount;
    return acc;
  }, {} as Record<string, number>);

  
  const sortedCategories = Object.entries(expensesByCategory)
    .sort(([, a], [, b]) => b - a)
    .slice(0, 5);

  return (
    <View style={styles.container}>
      {}
      <View style={styles.totalCard}>
        <View style={styles.totalHeader}>
          <View>
            <Text style={styles.totalLabel}>Total Spent</Text>
            <Text style={styles.totalAmount}>
              {CurrencyService.formatCurrency(totalExpenses, currency)}
            </Text>
          </View>
          {budget > 0 && (
            <View style={styles.budgetBadge}>
              <Text style={styles.budgetText}>
                {budgetPercentage.toFixed(0)}% of budget
              </Text>
            </View>
          )}
        </View>

        {budget > 0 && (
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
            <View style={styles.budgetInfo}>
              <Text style={styles.budgetLabel}>
                {budgetPercentage > 100 ? 'Over budget' : 'Remaining'}
              </Text>
              <Text
                style={[
                  styles.budgetAmount,
                  budgetPercentage > 100 && { color: Colors.light.error },
                ]}
              >
                {CurrencyService.formatCurrency(
                  Math.abs(budget - totalExpenses),
                  currency
                )}
              </Text>
            </View>
          </>
        )}
      </View>

      {}
      {sortedCategories.length > 0 && (
        <View style={styles.breakdownCard}>
          <Text style={styles.breakdownTitle}>Top Categories</Text>
          {sortedCategories.map(([categoryKey, amount]) => {
            const category = EXPENSE_CATEGORIES[categoryKey];
            const percentage = (amount / totalExpenses) * 100;

            return (
              <View key={categoryKey} style={styles.categoryRow}>
                <View style={styles.categoryInfo}>
                  <Text style={styles.categoryEmoji}>{category.emoji}</Text>
                  <View style={styles.categoryDetails}>
                    <Text style={styles.categoryName}>{category.label}</Text>
                    <View style={styles.categoryBar}>
                      <View
                        style={[
                          styles.categoryBarFill,
                          {
                            width: `${percentage}%`,
                            backgroundColor: category.color,
                          },
                        ]}
                      />
                    </View>
                  </View>
                </View>
                <View style={styles.categoryAmount}>
                  <Text style={styles.categoryAmountText}>
                    {CurrencyService.formatCurrency(amount, currency)}
                  </Text>
                  <Text style={styles.categoryPercentage}>
                    {percentage.toFixed(0)}%
                  </Text>
                </View>
              </View>
            );
          })}
        </View>
      )}

      {}
      <View style={styles.statsGrid}>
        <View style={styles.statCard}>
          <Ionicons name="receipt-outline" size={24} color={Colors.light.primary} />
          <Text style={styles.statValue}>{expenses.length}</Text>
          <Text style={styles.statLabel}>Transactions</Text>
        </View>
        <View style={styles.statCard}>
          <Ionicons name="trending-up-outline" size={24} color={Colors.light.success} />
          <Text style={styles.statValue}>
            {CurrencyService.formatCurrency(
              expenses.length > 0 ? totalExpenses / expenses.length : 0,
              currency
            )}
          </Text>
          <Text style={styles.statLabel}>Average</Text>
        </View>
        <View style={styles.statCard}>
          <Ionicons name="star-outline" size={24} color={Colors.light.warning} />
          <Text style={styles.statValue}>
            {CurrencyService.formatCurrency(
              Math.max(...expenses.map((e) => e.amount), 0),
              currency
            )}
          </Text>
          <Text style={styles.statLabel}>Highest</Text>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: Spacing.lg,
  },
  totalCard: {
    backgroundColor: Colors.light.surface,
    borderRadius: BorderRadius.lg,
    padding: Spacing.md,
    marginBottom: Spacing.md,
    ...Shadows.small,
  },
  totalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: Spacing.md,
  },
  totalLabel: {
    ...Typography.bodySmall,
    color: Colors.light.textSecondary,
    marginBottom: Spacing.xs,
  },
  totalAmount: {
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
  budgetInfo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  budgetLabel: {
    ...Typography.bodySmall,
    color: Colors.light.textSecondary,
  },
  budgetAmount: {
    ...Typography.bodySmall,
    fontWeight: '600',
    color: Colors.light.text,
  },
  breakdownCard: {
    backgroundColor: Colors.light.surface,
    borderRadius: BorderRadius.lg,
    padding: Spacing.md,
    marginBottom: Spacing.md,
    ...Shadows.small,
  },
  breakdownTitle: {
    ...Typography.h4,
    color: Colors.light.text,
    marginBottom: Spacing.md,
  },
  categoryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.md,
  },
  categoryInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  categoryEmoji: {
    fontSize: 24,
    marginRight: Spacing.sm,
  },
  categoryDetails: {
    flex: 1,
  },
  categoryName: {
    ...Typography.bodySmall,
    color: Colors.light.text,
    fontWeight: '600',
    marginBottom: Spacing.xs,
  },
  categoryBar: {
    height: 4,
    backgroundColor: Colors.light.surfaceVariant,
    borderRadius: BorderRadius.full,
    overflow: 'hidden',
  },
  categoryBarFill: {
    height: '100%',
    borderRadius: BorderRadius.full,
  },
  categoryAmount: {
    alignItems: 'flex-end',
    marginLeft: Spacing.md,
  },
  categoryAmountText: {
    ...Typography.bodySmall,
    fontWeight: '700',
    color: Colors.light.text,
  },
  categoryPercentage: {
    ...Typography.caption,
    color: Colors.light.textSecondary,
  },
  statsGrid: {
    flexDirection: 'row',
    marginHorizontal: -Spacing.xs,
  },
  statCard: {
    flex: 1,
    backgroundColor: Colors.light.surface,
    borderRadius: BorderRadius.lg,
    padding: Spacing.md,
    marginHorizontal: Spacing.xs,
    alignItems: 'center',
    ...Shadows.small,
  },
  statValue: {
    ...Typography.body,
    fontWeight: '700',
    color: Colors.light.text,
    marginTop: Spacing.sm,
  },
  statLabel: {
    ...Typography.caption,
    color: Colors.light.textSecondary,
    marginTop: Spacing.xs,
  },
});

