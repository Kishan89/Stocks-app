import AsyncStorage from '@react-native-async-storage/async-storage';
import { API_CONFIG } from '../config/apiConfig';

// Cache expiry times based on data type
const getCacheExpiryTime = (key) => {
  if (key.includes('top_gainers_losers')) {
    return API_CONFIG.CACHE_EXPIRY.TOP_GAINERS_LOSERS * 60 * 1000;
  }
  if (key.includes('company_')) {
    return API_CONFIG.CACHE_EXPIRY.COMPANY_OVERVIEW * 60 * 1000;
  }
  if (key.includes('daily_') || key.includes('intraday_')) {
    return API_CONFIG.CACHE_EXPIRY.STOCK_PRICES * 60 * 1000;
  }
  if (key.includes('search_')) {
    return API_CONFIG.CACHE_EXPIRY.SEARCH_RESULTS * 60 * 1000;
  }
  if (key.includes('news_')) {
    return API_CONFIG.CACHE_EXPIRY.NEWS * 60 * 1000;
  }
  return 30 * 60 * 1000;
};

export const cacheData = async (key, data, customExpiryMinutes = null) => {
  try {
    const expiryTime = customExpiryMinutes 
      ? customExpiryMinutes * 60 * 1000 
      : getCacheExpiryTime(key);
      
    const cacheItem = {
      data,
      timestamp: Date.now(),
      expiryTime,
    };
    await AsyncStorage.setItem(key, JSON.stringify(cacheItem));
    console.log(`📦 Cached data for ${key} (expires in ${Math.round(expiryTime / 60000)} minutes)`);
  } catch (error) {
    console.error('Error caching data:', error);
  }
};

export const getCachedData = async (key) => {
  try {
    const cachedItem = await AsyncStorage.getItem(key);
    if (!cachedItem) return null;

    const { data, timestamp, expiryTime } = JSON.parse(cachedItem);
    const age = Date.now() - timestamp;
    const isExpired = age > (expiryTime || getCacheExpiryTime(key));

    if (isExpired) {
      await AsyncStorage.removeItem(key);
      console.log(`🗑️ Expired cache removed for ${key} (was ${Math.round(age / 60000)} minutes old)`);
      return null;
    }

    const remainingTime = Math.round(((expiryTime || getCacheExpiryTime(key)) - age) / 60000);
    console.log(`📦 Using cached data for ${key} (expires in ${remainingTime} minutes)`);
    return data;
  } catch (error) {
    console.error('Error getting cached data:', error);
    return null;
  }
};

export const clearCache = async () => {
  try {
    const keys = await AsyncStorage.getAllKeys();
    const cacheKeys = keys.filter(key => key.startsWith('cache_'));
    await AsyncStorage.multiRemove(cacheKeys);
    console.log('Cache cleared successfully');
  } catch (error) {
    console.error('Error clearing cache:', error);
  }
};
