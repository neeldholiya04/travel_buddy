import { CreateTripForm, CreateExpenseForm, CreateActivityForm } from '../types';

export class ValidationError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'ValidationError';
  }
}

export const Validation = {
  validateTrip(data: CreateTripForm): { isValid: boolean; errors: Record<string, string> } {
    const errors: Record<string, string> = {};

    if (!data.name || data.name.trim().length === 0) {
      errors.name = 'Trip name is required';
    } else if (data.name.trim().length < 3) {
      errors.name = 'Trip name must be at least 3 characters';
    } else if (data.name.trim().length > 100) {
      errors.name = 'Trip name must be less than 100 characters';
    }

    if (!data.destination || data.destination.trim().length === 0) {
      errors.destination = 'Destination is required';
    } else if (data.destination.trim().length < 2) {
      errors.destination = 'Destination must be at least 2 characters';
    }

    if (!data.startDate) {
      errors.startDate = 'Start date is required';
    }

    if (!data.endDate) {
      errors.endDate = 'End date is required';
    }

    if (data.startDate && data.endDate && data.startDate > data.endDate) {
      errors.endDate = 'End date must be after start date';
    }

    if (data.budget) {
      const budget = parseFloat(data.budget);
      if (isNaN(budget)) {
        errors.budget = 'Budget must be a valid number';
      } else if (budget < 0) {
        errors.budget = 'Budget must be positive';
      } else if (budget > 10000000) {
        errors.budget = 'Budget seems unrealistic';
      }
    }

    if (!data.currency || data.currency.length !== 3) {
      errors.currency = 'Valid currency code is required';
    }

    return {
      isValid: Object.keys(errors).length === 0,
      errors,
    };
  },

  validateExpense(data: CreateExpenseForm): { isValid: boolean; errors: Record<string, string> } {
    const errors: Record<string, string> = {};

    if (!data.title || data.title.trim().length === 0) {
      errors.title = 'Expense title is required';
    } else if (data.title.trim().length < 2) {
      errors.title = 'Title must be at least 2 characters';
    } else if (data.title.trim().length > 100) {
      errors.title = 'Title must be less than 100 characters';
    }

    if (!data.amount || data.amount.trim().length === 0) {
      errors.amount = 'Amount is required';
    } else {
      const amount = parseFloat(data.amount);
      if (isNaN(amount)) {
        errors.amount = 'Amount must be a valid number';
      } else if (amount <= 0) {
        errors.amount = 'Amount must be greater than 0';
      } else if (amount > 1000000) {
        errors.amount = 'Amount seems unrealistic';
      }
    }

    if (!data.category) {
      errors.category = 'Category is required';
    }

    if (!data.date) {
      errors.date = 'Date is required';
    }

    if (data.notes && data.notes.length > 500) {
      errors.notes = 'Notes must be less than 500 characters';
    }

    return {
      isValid: Object.keys(errors).length === 0,
      errors,
    };
  },

  validateActivity(data: CreateActivityForm): { isValid: boolean; errors: Record<string, string> } {
    const errors: Record<string, string> = {};

    if (!data.title || data.title.trim().length === 0) {
      errors.title = 'Activity title is required';
    } else if (data.title.trim().length < 2) {
      errors.title = 'Title must be at least 2 characters';
    } else if (data.title.trim().length > 100) {
      errors.title = 'Title must be less than 100 characters';
    }

    if (!data.description || data.description.trim().length === 0) {
      errors.description = 'Description is required';
    } else if (data.description.trim().length < 5) {
      errors.description = 'Description must be at least 5 characters';
    } else if (data.description.trim().length > 500) {
      errors.description = 'Description must be less than 500 characters';
    }

    if (!data.startTime) {
      errors.startTime = 'Start time is required';
    }

    if (!data.endTime) {
      errors.endTime = 'End time is required';
    }

    if (data.startTime && data.endTime && data.startTime >= data.endTime) {
      errors.endTime = 'End time must be after start time';
    }

    if (data.location && data.location.length > 200) {
      errors.location = 'Location must be less than 200 characters';
    }

    if (data.notes && data.notes.length > 500) {
      errors.notes = 'Notes must be less than 500 characters';
    }

    return {
      isValid: Object.keys(errors).length === 0,
      errors,
    };
  },

  isValidEmail(email: string): boolean {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  },

  isValidPhone(phone: string): boolean {
    const phoneRegex = /^\+?[\d\s-()]{10,}$/;
    return phoneRegex.test(phone);
  },

  isValidUrl(url: string): boolean {
    try {
      new URL(url);
      return true;
    } catch {
      return false;
    }
  },

  isValidCurrencyCode(code: string): boolean {
    return /^[A-Z]{3}$/.test(code);
  },

  isValidAmount(amount: string): boolean {
    const num = parseFloat(amount);
    return !isNaN(num) && num > 0 && num < 10000000;
  },

  isValidDateRange(startDate: Date, endDate: Date): boolean {
    return startDate <= endDate;
  },

  isValidTimeRange(startTime: Date, endTime: Date): boolean {
    return startTime < endTime;
  },

  sanitizeInput(input: string): string {
    return input.trim().replace(/[<>]/g, '');
  },

  formatCurrencyInput(input: string): string {
    const cleaned = input.replace(/[^\d.]/g, '');
    
    const parts = cleaned.split('.');
    if (parts.length > 2) {
      return parts[0] + '.' + parts.slice(1).join('');
    }

    if (parts[1] && parts[1].length > 2) {
      return parts[0] + '.' + parts[1].substring(0, 2);
    }

    return cleaned;
  },
};
