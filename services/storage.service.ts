import AsyncStorage from '@react-native-async-storage/async-storage';
import { Trip } from '../types';

const STORAGE_KEYS = {
  TRIPS: '@travel_buddy_trips',
  CURRENCY_RATES: '@travel_buddy_currency_rates',
  USER_PREFERENCES: '@travel_buddy_preferences',
};

export class StorageService {
  static async getAllTrips(): Promise<Trip[]> {
    try {
      const tripsJson = await AsyncStorage.getItem(STORAGE_KEYS.TRIPS);
      return tripsJson ? JSON.parse(tripsJson) : [];
    } catch (error) {
      console.error('Error loading trips:', error);
      return [];
    }
  }

  static async getTripById(id: string): Promise<Trip | null> {
    try {
      const trips = await this.getAllTrips();
      return trips.find(trip => trip.id === id) || null;
    } catch (error) {
      console.error('Error loading trip:', error);
      return null;
    }
  }

  static async saveTrip(trip: Trip): Promise<void> {
    try {
      const trips = await this.getAllTrips();
      const existingIndex = trips.findIndex(t => t.id === trip.id);
      
      if (existingIndex >= 0) {
        trips[existingIndex] = { ...trip, updatedAt: new Date().toISOString() };
      } else {
        trips.push(trip);
      }
      
      await AsyncStorage.setItem(STORAGE_KEYS.TRIPS, JSON.stringify(trips));
    } catch (error) {
      console.error('Error saving trip:', error);
      throw error;
    }
  }

  static async deleteTrip(id: string): Promise<void> {
    try {
      const trips = await this.getAllTrips();
      const filteredTrips = trips.filter(trip => trip.id !== id);
      await AsyncStorage.setItem(STORAGE_KEYS.TRIPS, JSON.stringify(filteredTrips));
    } catch (error) {
      console.error('Error deleting trip:', error);
      throw error;
    }
  }

  static async updateTrip(id: string, updates: Partial<Trip>): Promise<void> {
    try {
      const trips = await this.getAllTrips();
      const tripIndex = trips.findIndex(t => t.id === id);
      
      if (tripIndex >= 0) {
        trips[tripIndex] = {
          ...trips[tripIndex],
          ...updates,
          updatedAt: new Date().toISOString(),
        };
        await AsyncStorage.setItem(STORAGE_KEYS.TRIPS, JSON.stringify(trips));
      }
    } catch (error) {
      console.error('Error updating trip:', error);
      throw error;
    }
  }

  static async saveCurrencyRates(rates: any): Promise<void> {
    try {
      await AsyncStorage.setItem(
        STORAGE_KEYS.CURRENCY_RATES,
        JSON.stringify({
          ...rates,
          cachedAt: Date.now(),
        })
      );
    } catch (error) {
      console.error('Error saving currency rates:', error);
    }
  }

  static async getCurrencyRates(): Promise<any | null> {
    try {
      const ratesJson = await AsyncStorage.getItem(STORAGE_KEYS.CURRENCY_RATES);
      if (!ratesJson) return null;

      const cached = JSON.parse(ratesJson);
      if (Date.now() - cached.cachedAt > 24 * 60 * 60 * 1000) {
        return null;
      }
      return cached;
    } catch (error) {
      console.error('Error loading currency rates:', error);
      return null;
    }
  }

  static async savePreference(key: string, value: any): Promise<void> {
    try {
      const prefsJson = await AsyncStorage.getItem(STORAGE_KEYS.USER_PREFERENCES);
      const prefs = prefsJson ? JSON.parse(prefsJson) : {};
      prefs[key] = value;
      await AsyncStorage.setItem(STORAGE_KEYS.USER_PREFERENCES, JSON.stringify(prefs));
    } catch (error) {
      console.error('Error saving preference:', error);
    }
  }

  static async getPreference(key: string): Promise<any> {
    try {
      const prefsJson = await AsyncStorage.getItem(STORAGE_KEYS.USER_PREFERENCES);
      const prefs = prefsJson ? JSON.parse(prefsJson) : {};
      return prefs[key];
    } catch (error) {
      console.error('Error loading preference:', error);
      return null;
    }
  }

  static async clearAll(): Promise<void> {
    try {
      await AsyncStorage.multiRemove([
        STORAGE_KEYS.TRIPS,
        STORAGE_KEYS.CURRENCY_RATES,
        STORAGE_KEYS.USER_PREFERENCES,
      ]);
    } catch (error) {
      console.error('Error clearing storage:', error);
      throw error;
    }
  }
}
