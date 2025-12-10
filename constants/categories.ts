import { ExpenseCategory } from '../types';

export interface CategoryConfig {
  label: string;
  icon: string;
  color: string;
  emoji: string;
}

export const EXPENSE_CATEGORIES: Record<ExpenseCategory, CategoryConfig> = {
  accommodation: {
    label: 'Accommodation',
    icon: 'bed',
    color: '#8B5CF6',
    emoji: '🏨',
  },
  food: {
    label: 'Food & Dining',
    icon: 'restaurant',
    color: '#EF4444',
    emoji: '🍽️',
  },
  transportation: {
    label: 'Transportation',
    icon: 'car',
    color: '#3B82F6',
    emoji: '🚗',
  },
  activities: {
    label: 'Activities',
    icon: 'local-activity',
    color: '#10B981',
    emoji: '🎭',
  },
  shopping: {
    label: 'Shopping',
    icon: 'shopping-bag',
    color: '#F59E0B',
    emoji: '🛍️',
  },
  other: {
    label: 'Other',
    icon: 'more-horiz',
    color: '#6B7280',
    emoji: '📌',
  },
};

export const POPULAR_CURRENCIES = [
  { code: 'USD', symbol: '$', name: 'US Dollar' },
  { code: 'EUR', symbol: '€', name: 'Euro' },
  { code: 'GBP', symbol: '£', name: 'British Pound' },
  { code: 'JPY', symbol: '¥', name: 'Japanese Yen' },
  { code: 'AUD', symbol: 'A$', name: 'Australian Dollar' },
  { code: 'CAD', symbol: 'C$', name: 'Canadian Dollar' },
  { code: 'CHF', symbol: 'Fr', name: 'Swiss Franc' },
  { code: 'CNY', symbol: '¥', name: 'Chinese Yuan' },
  { code: 'INR', symbol: '₹', name: 'Indian Rupee' },
  { code: 'SGD', symbol: 'S$', name: 'Singapore Dollar' },
];

export const DEFAULT_CURRENCY = 'USD';

export const DATE_FORMAT = {
  display: 'MMM DD, YYYY',
  input: 'YYYY-MM-DD',
  time: 'HH:mm',
  datetime: 'MMM DD, YYYY HH:mm',
};
