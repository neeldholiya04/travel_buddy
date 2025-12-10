import axios from 'axios';
import { StorageService } from './storage.service';

const EXCHANGE_RATE_API = 'https://api.exchangerate-api.com/v4/latest';

export interface ExchangeRates {
  base: string;
  rates: Record<string, number>;
  date: string;
}

export class CurrencyService {
  private static cachedRates: ExchangeRates | null = null;
  private static lastFetchTime: number = 0;
  private static readonly CACHE_DURATION = 60 * 60 * 1000; 

  static async getExchangeRates(baseCurrency: string = 'USD'): Promise<ExchangeRates> {
    try {
      const now = Date.now();
      if (
        this.cachedRates &&
        this.cachedRates.base === baseCurrency &&
        now - this.lastFetchTime < this.CACHE_DURATION
      ) {
        return this.cachedRates;
      }

      const cached = await StorageService.getCurrencyRates();
      if (cached && cached.base === baseCurrency) {
        this.cachedRates = cached;
        this.lastFetchTime = cached.cachedAt;
        return cached;
      }

      const response = await axios.get(`${EXCHANGE_RATE_API}/${baseCurrency}`, {
        timeout: 10000,
      });

      const rates: ExchangeRates = {
        base: response.data.base,
        rates: response.data.rates,
        date: response.data.date,
      };

      this.cachedRates = rates;
      this.lastFetchTime = now;
      await StorageService.saveCurrencyRates(rates);

      return rates;
    } catch (error) {
      console.error('Error fetching exchange rates:', error);
      
      if (this.cachedRates) {
        return this.cachedRates;
      }

      throw new Error('Unable to fetch exchange rates. Please check your internet connection.');
    }
  }

  static async convertCurrency(
    amount: number,
    fromCurrency: string,
    toCurrency: string
  ): Promise<number> {
    if (fromCurrency === toCurrency) {
      return amount;
    }

    try {
      const rates = await this.getExchangeRates(fromCurrency);
      const rate = rates.rates[toCurrency];

      if (!rate) {
        throw new Error(`Exchange rate not found for ${toCurrency}`);
      }

      return amount * rate;
    } catch (error) {
      console.error('Currency conversion error:', error);
      throw error;
    }
  }

  static async convertMultipleCurrencies(
    amounts: Array<{ amount: number; currency: string }>,
    targetCurrency: string
  ): Promise<number> {
    try {
      let total = 0;

      for (const item of amounts) {
        const converted = await this.convertCurrency(
          item.amount,
          item.currency,
          targetCurrency
        );
        total += converted;
      }

      return total;
    } catch (error) {
      console.error('Multiple currency conversion error:', error);
      throw error;
    }
  }

  static formatCurrency(amount: number, currency: string): string {
    try {
      return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: currency,
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      }).format(amount);
    } catch (error) {
      return `${currency} ${amount.toFixed(2)}`;
    }
  }

  static getCurrencySymbol(currency: string): string {
    const symbols: Record<string, string> = {
      USD: '$',
      EUR: '€',
      GBP: '£',
      JPY: '¥',
      INR: '₹',
      AUD: 'A$',
      CAD: 'C$',
      CHF: 'Fr',
      CNY: '¥',
      SGD: 'S$',
    };

    return symbols[currency] || currency;
  }

  static clearCache(): void {
    this.cachedRates = null;
    this.lastFetchTime = 0;
  }
}

