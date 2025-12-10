import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { Colors, Spacing, Typography, BorderRadius } from '../../constants/theme';
import { EXPENSE_CATEGORIES } from '../../constants/categories';
import { ExpenseCategory } from '../../types';

interface CategoryPickerProps {
  selectedCategory: ExpenseCategory | null;
  onSelect: (category: ExpenseCategory | null) => void;
  showAll?: boolean;
}

export const CategoryPicker: React.FC<CategoryPickerProps> = ({
  selectedCategory,
  onSelect,
  showAll = true,
}) => {
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.container}
    >
      {showAll && (
        <TouchableOpacity
          style={[
            styles.categoryChip,
            !selectedCategory && styles.categoryChipActive,
          ]}
          onPress={() => onSelect(null)}
        >
          <Text
            style={[
              styles.categoryText,
              !selectedCategory && styles.categoryTextActive,
            ]}
          >
            All
          </Text>
        </TouchableOpacity>
      )}

      {Object.entries(EXPENSE_CATEGORIES).map(([key, config]) => {
        const isActive = selectedCategory === key;
        
        return (
          <TouchableOpacity
            key={key}
            style={[
              styles.categoryChip,
              isActive && styles.categoryChipActive,
              { borderColor: config.color },
            ]}
            onPress={() => onSelect(key as ExpenseCategory)}
          >
            <Text style={styles.emoji}>{config.emoji}</Text>
            <Text
              style={[
                styles.categoryText,
                isActive && styles.categoryTextActive,
              ]}
            >
              {config.label}
            </Text>
          </TouchableOpacity>
        );
      })}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.sm,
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
    marginRight: Spacing.sm,
  },
  categoryChipActive: {
    backgroundColor: Colors.light.primary,
    borderColor: Colors.light.primary,
  },
  emoji: {
    fontSize: 20,
    marginRight: Spacing.xs,
  },
  categoryText: {
    ...Typography.bodySmall,
    color: Colors.light.text,
    fontWeight: '600',
  },
  categoryTextActive: {
    color: Colors.light.background,
  },
});
