export interface Trip {
  id: string;
  name: string;
  destination: string;
  startDate: string;
  endDate: string;
  coverImage?: string;
  budget: number;
  currency: string;
  itinerary: DailyItinerary[];
  expenses: Expense[];
  images: string[];
  createdAt: string;
  updatedAt: string;
}

export interface DailyItinerary {
  id: string;
  date: string;
  activities: Activity[];
}

export interface Activity {
  id: string;
  title: string;
  description: string;
  startTime: string;
  endTime: string;
  location?: string;
  notes?: string;
}

export interface Expense {
  id: string;
  title: string;
  amount: number;
  category: ExpenseCategory;
  date: string;
  notes?: string;
  currency: string;
}

export type ExpenseCategory = 
  | 'accommodation'
  | 'food'
  | 'transportation'
  | 'activities'
  | 'shopping'
  | 'other';

export interface CurrencyRate {
  base: string;
  rates: Record<string, number>;
  timestamp: number;
}

export interface CreateTripForm {
  name: string;
  destination: string;
  startDate: Date;
  endDate: Date;
  budget: string;
  currency: string;
}

export interface CreateExpenseForm {
  title: string;
  amount: string;
  category: ExpenseCategory;
  date: Date;
  notes: string;
}

export interface CreateActivityForm {
  title: string;
  description: string;
  startTime: Date;
  endTime: Date;
  location: string;
  notes: string;
}
