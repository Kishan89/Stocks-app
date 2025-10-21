import axios from 'axios';
import { cacheData, getCachedData } from './cache';
import { API_CONFIG, API_ENDPOINTS, buildApiUrl, checkRateLimit } from '../config/apiConfig';

const api = axios.create({
  baseURL: API_CONFIG.BASE_URL,
  timeout: API_CONFIG.TIMEOUT,
});

export const fetchTopGainersLosers = async () => {
  const cacheKey = 'cache_top_gainers_losers';
  
  try {
    const cachedData = await getCachedData(cacheKey);
    if (cachedData) {
      return cachedData;
    }

    if (!checkRateLimit()) {
      const cachedData = await getCachedData(cacheKey);
      if (cachedData) {
        return cachedData;
      }
      throw new Error('API rate limit exceeded');
    }

    const url = buildApiUrl(API_ENDPOINTS.TOP_GAINERS_LOSERS);
    const response = await axios.get(url);
    const data = response.data;
    
    if (data.Information || data.Error || data.Note) {
      throw new Error(data.Information || data.Error || data.Note);
    }
    
    const hasValidData = data.top_gainers?.length > 0 || data.top_losers?.length > 0;
    if (!hasValidData) {
      throw new Error('No valid data received from API');
    }
    
    await cacheData(cacheKey, data);
    return data;
  } catch (error) {
    console.error('Error fetching top gainers/losers:', error);
    throw error;
  }
};

export const fetchCompanyOverview = async (symbol) => {
  const cacheKey = `cache_company_${symbol}`;
  
  try {
    const cachedData = await getCachedData(cacheKey);
    if (cachedData) {
      return cachedData;
    }

    if (!checkRateLimit()) {
      const cachedData = await getCachedData(cacheKey);
      if (cachedData) {
        return cachedData;
      }
      throw new Error('API rate limit exceeded');
    }

    const url = buildApiUrl(API_ENDPOINTS.COMPANY_OVERVIEW, { symbol });
    const response = await axios.get(url);
    const data = response.data;
    
    if (data.Information || data.Error || !data.Name) {
      throw new Error(data.Information || data.Error || 'No company data found');
    }
    
    await cacheData(cacheKey, data);
    return data;
  } catch (error) {
    console.error('Error fetching company overview:', error);
    throw error;
  }
};


export const fetchDailyPrices = async (symbol) => {
  const cacheKey = `cache_daily_${symbol}`;
  
  try {
    const cachedData = await getCachedData(cacheKey);
    if (cachedData) {
      return cachedData;
    }

    if (!checkRateLimit()) {
      throw new Error('API rate limit exceeded');
    }

    const url = buildApiUrl(API_ENDPOINTS.TIME_SERIES_DAILY, { symbol });
    const response = await axios.get(url);
    const data = response.data;
    
    if (data.Information || data.Error || !data['Time Series (Daily)']) {
      throw new Error(data.Information || data.Error || 'No daily price data found');
    }
    
    await cacheData(cacheKey, data);
    return data;
  } catch (error) {
    console.error('Error fetching daily prices:', error);
    throw error;
  }
};

export const searchTickers = async (keywords) => {
  const cacheKey = `cache_search_${keywords}`;
  
  try {
    const cachedData = await getCachedData(cacheKey);
    if (cachedData) {
      return cachedData;
    }

    if (!checkRateLimit()) {
      return { bestMatches: [] };
    }

    const url = buildApiUrl(API_ENDPOINTS.SYMBOL_SEARCH, { keywords });
    const response = await axios.get(url);
    const data = response.data;
    
    if (data.Information || data.Error) {
      return { bestMatches: [] };
    }
    
    await cacheData(cacheKey, data);
    return data;
  } catch (error) {
    return { bestMatches: [] };
  }
};
