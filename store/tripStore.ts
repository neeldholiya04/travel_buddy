import { create } from 'zustand';
import { Trip, DailyItinerary, Activity, Expense } from '../types';
import { StorageService } from '../services/storage.service';

interface TripStore {
  trips: Trip[];
  loading: boolean;
  error: string | null;
  selectedTripId: string | null;

  loadTrips: () => Promise<void>;
  addTrip: (trip: Trip) => Promise<void>;
  updateTrip: (id: string, updates: Partial<Trip>) => Promise<void>;
  deleteTrip: (id: string) => Promise<void>;
  selectTrip: (id: string | null) => void;
  getTrip: (id: string) => Trip | undefined;

  addActivity: (tripId: string, date: string, activity: Activity) => Promise<void>;
  updateActivity: (tripId: string, date: string, activityId: string, updates: Partial<Activity>) => Promise<void>;
  deleteActivity: (tripId: string, date: string, activityId: string) => Promise<void>;

  addExpense: (tripId: string, expense: Expense) => Promise<void>;
  updateExpense: (tripId: string, expenseId: string, updates: Partial<Expense>) => Promise<void>;
  deleteExpense: (tripId: string, expenseId: string) => Promise<void>;

  addImages: (tripId: string, imageUris: string[]) => Promise<void>;
  removeImage: (tripId: string, imageUri: string) => Promise<void>;

  clearError: () => void;
  reset: () => void;
}

export const useTripStore = create<TripStore>((set, get) => ({
  trips: [],
  loading: false,
  error: null,
  selectedTripId: null,

  loadTrips: async () => {
    set({ loading: true, error: null });
    try {
      const trips = await StorageService.getAllTrips();
      set({ trips, loading: false });
    } catch (error) {
      set({ error: 'Failed to load trips', loading: false });
    }
  },

  addTrip: async (trip: Trip) => {
    set({ loading: true, error: null });
    try {
      await StorageService.saveTrip(trip);
      set(state => ({ 
        trips: [...state.trips, trip], 
        loading: false 
      }));
    } catch (error) {
      set({ error: 'Failed to add trip', loading: false });
      throw error;
    }
  },

  updateTrip: async (id: string, updates: Partial<Trip>) => {
    set({ loading: true, error: null });
    try {
      await StorageService.updateTrip(id, updates);
      set(state => ({
        trips: state.trips.map(trip =>
          trip.id === id ? { ...trip, ...updates, updatedAt: new Date().toISOString() } : trip
        ),
        loading: false,
      }));
    } catch (error) {
      set({ error: 'Failed to update trip', loading: false });
      throw error;
    }
  },

  deleteTrip: async (id: string) => {
    set({ loading: true, error: null });
    try {
      await StorageService.deleteTrip(id);
      set(state => ({
        trips: state.trips.filter(trip => trip.id !== id),
        selectedTripId: state.selectedTripId === id ? null : state.selectedTripId,
        loading: false,
      }));
    } catch (error) {
      set({ error: 'Failed to delete trip', loading: false });
      throw error;
    }
  },

  selectTrip: (id: string | null) => {
    set({ selectedTripId: id });
  },

  getTrip: (id: string) => {
    return get().trips.find(trip => trip.id === id);
  },

  addActivity: async (tripId: string, date: string, activity: Activity) => {
    const trip = get().getTrip(tripId);
    if (!trip) throw new Error('Trip not found');

    const itinerary = [...trip.itinerary];
    const dayIndex = itinerary.findIndex(day => day.date === date);

    if (dayIndex >= 0) {
      itinerary[dayIndex].activities.push(activity);
    } else {
      itinerary.push({
        id: `day-${Date.now()}`,
        date,
        activities: [activity],
      });
    }

    await get().updateTrip(tripId, { itinerary });
  },

  updateActivity: async (tripId: string, date: string, activityId: string, updates: Partial<Activity>) => {
    const trip = get().getTrip(tripId);
    if (!trip) throw new Error('Trip not found');

    const itinerary = trip.itinerary.map(day => {
      if (day.date === date) {
        return {
          ...day,
          activities: day.activities.map(activity =>
            activity.id === activityId ? { ...activity, ...updates } : activity
          ),
        };
      }
      return day;
    });

    await get().updateTrip(tripId, { itinerary });
  },

  deleteActivity: async (tripId: string, date: string, activityId: string) => {
    const trip = get().getTrip(tripId);
    if (!trip) throw new Error('Trip not found');

    const itinerary = trip.itinerary.map(day => {
      if (day.date === date) {
        return {
          ...day,
          activities: day.activities.filter(activity => activity.id !== activityId),
        };
      }
      return day;
    }).filter(day => day.activities.length > 0);

    await get().updateTrip(tripId, { itinerary });
  },

  addExpense: async (tripId: string, expense: Expense) => {
    const trip = get().getTrip(tripId);
    if (!trip) throw new Error('Trip not found');

    const expenses = [...trip.expenses, expense];
    await get().updateTrip(tripId, { expenses });
  },

  updateExpense: async (tripId: string, expenseId: string, updates: Partial<Expense>) => {
    const trip = get().getTrip(tripId);
    if (!trip) throw new Error('Trip not found');

    const expenses = trip.expenses.map(expense =>
      expense.id === expenseId ? { ...expense, ...updates } : expense
    );

    await get().updateTrip(tripId, { expenses });
  },

  deleteExpense: async (tripId: string, expenseId: string) => {
    const trip = get().getTrip(tripId);
    if (!trip) throw new Error('Trip not found');

    const expenses = trip.expenses.filter(expense => expense.id !== expenseId);
    await get().updateTrip(tripId, { expenses });
  },

  addImages: async (tripId: string, imageUris: string[]) => {
    const trip = get().getTrip(tripId);
    if (!trip) throw new Error('Trip not found');

    const images = [...trip.images, ...imageUris];
    await get().updateTrip(tripId, { images });
  },

  removeImage: async (tripId: string, imageUri: string) => {
    const trip = get().getTrip(tripId);
    if (!trip) throw new Error('Trip not found');

    const images = trip.images.filter(uri => uri !== imageUri);
    await get().updateTrip(tripId, { images });
  },

  clearError: () => set({ error: null }),

  reset: () => set({
    trips: [],
    loading: false,
    error: null,
    selectedTripId: null,
  }),
}));
