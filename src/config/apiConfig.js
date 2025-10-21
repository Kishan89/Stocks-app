import Constants from 'expo-constants';
export const API_CONFIG = {
  API_KEY: Constants.expoConfig?.extra?.alphaVantageApiKey || 'JI02FM6O7RT5BUTP',
  BASE_URL: 'https://www.alphavantage.co/query',
  TIMEOUT: 10000,
  
  RATE_LIMITS: {
    PER_MINUTE: 5,
    PER_DAY: 25
  },
  
  CACHE_EXPIRY: {
    TOP_GAINERS_LOSERS: 60,
    COMPANY_OVERVIEW: 1440,
    STOCK_PRICES: 30,
    SEARCH_RESULTS: 1440,
    NEWS: 120
  }
};

export const API_ENDPOINTS = {
  TOP_GAINERS_LOSERS: 'TOP_GAINERS_LOSERS',
  COMPANY_OVERVIEW: 'OVERVIEW',
  SYMBOL_SEARCH: 'SYMBOL_SEARCH',
  TIME_SERIES_DAILY: 'TIME_SERIES_DAILY',
  TIME_SERIES_INTRADAY: 'TIME_SERIES_INTRADAY',
  NEWS_SENTIMENT: 'NEWS_SENTIMENT'
};

export const buildApiUrl = (functionName, params = {}) => {
  const url = new URL(API_CONFIG.BASE_URL);
  url.searchParams.append('function', functionName);
  url.searchParams.append('apikey', API_CONFIG.API_KEY);
  
  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null) {
      url.searchParams.append(key, value);
    }
  });
  
  return url.toString();
};

let apiCallCount = 0;
let lastResetTime = Date.now();

export const checkRateLimit = () => {
  const now = Date.now();
  const timeSinceReset = now - lastResetTime;
  
  if (timeSinceReset >= 60000) {
    apiCallCount = 0;
    lastResetTime = now;
  }
  
  if (apiCallCount >= API_CONFIG.RATE_LIMITS.PER_MINUTE) {
    const waitTime = 60000 - timeSinceReset;
    console.warn(`Rate limit reached. Please wait ${Math.ceil(waitTime / 1000)} seconds.`);
    return false;
  }
  
  apiCallCount++;
  return true;
};

export default API_CONFIG;
