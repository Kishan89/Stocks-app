# 📈 Stocks App - React Native SDE Intern Assignment

<div align="center">

**A comprehensive React Native stock tracking application built with Expo**

[![GitHub Repository](https://img.shields.io/badge/GitHub-Repository-black?style=for-the-badge&logo=github)](https://github.com/Kishan89/Stocks-app)
[![Demo Video](https://img.shields.io/badge/Demo-Video-red?style=for-the-badge&logo=youtube)](https://drive.google.com/file/d/1Lh9CfjEGQkR2rKCCgpHtjIws3e5wVU4_/view?usp=sharing)
[![APK Download](https://img.shields.io/badge/APK-Download-green?style=for-the-badge&logo=android)](https://drive.google.com/file/d/12_sB2vrHM8ujEjbTwx-BjZkLThUStMKH/view?usp=sharing)

</div>

## 📋 Assignment Overview

This is a React Native application created for the **SDE Intern Assignment** that implements a stocks/ETFs broking platform. The app provides real-time stock data, watchlist management, and detailed stock analytics using the Alpha Vantage API.

### 🎯 Assignment Requirements Implemented

✅ **Two Main Tabs**: Stocks (Explore) and Watchlist  
✅ **Explore Screen**: Top Gainers and Losers sections with stock cards  
✅ **Watchlist Management**: Multiple watchlists with empty states  
✅ **Product Screen**: Stock details with interactive line charts  
✅ **Add to Watchlist**: Modal popup for creating/selecting watchlists  
✅ **View All Screen**: Paginated stock listings  
✅ **Alpha Vantage API Integration**: Real-time stock data  
✅ **Caching System**: API response caching with expiration  
✅ **Loading/Error/Empty States**: Comprehensive state handling  
✅ **Theme Support**: Dynamic Light/Dark mode switching</div>

## 🌟 Core Features

### 📱 Main Application Structure
- **🏠 Explore Screen**: Home tab displaying Top Gainers and Top Losers sections
- **⭐ Watchlist Screen**: Manage multiple watchlists with empty state handling
- **📊 Product Screen**: Detailed stock information with interactive price charts
- **📋 View All Screen**: Paginated listings for gainers/losers sections
- **➕ Add to Watchlist Modal**: Create new watchlists or add to existing ones

### 🚀 Technical Features
- **📊 Real-time Stock Data** - Alpha Vantage API integration
- **💾 Smart Caching** - 5-minute cache expiry for optimal performance
- **🌓 Theme Support** - Dynamic light/dark mode switching
- **📈 Interactive Charts** - Line graphs with multiple timeframes
- **🔄 State Management** - Loading, error, and empty states
- **📱 Responsive Design** - Works across different screen sizes

## 📱 App Screenshots

<div align="center">

### 🏠 Explore Screen
<img src="assets/screenshots/explore-screen.jpg" width="250" alt="Explore Screen">
<img src="assets/screenshots/lightmode-explore-screen.jpg" width="250" alt="Light Mode Explore">

*Dark Mode Explore Screen &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; Light Mode Explore Screen*

### 📊 Top Gainers & Losers  
<img src="assets/screenshots/top-gainers.jpg" width="250" alt="Top Gainers">
<img src="assets/screenshots/top-losers.jpg" width="250" alt="Top Losers">

*Top Gainers Section &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; Top Losers Section*

### 📈 Stock Details & Search
<img src="assets/screenshots/detail-screen.jpg" width="250" alt="Detail Screen">
<img src="assets/screenshots/search.jpg" width="250" alt="Search Screen">

*Stock Detail Screen &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; Search Functionality*

### ⭐ Watchlist Management
<img src="assets/screenshots/watchlist-screen.jpg" width="160" alt="Watchlist Screen">
<img src="assets/screenshots/watchlist-modal.jpg" width="160" alt="Watchlist Modal">
<img src="assets/screenshots/watchlsit-detail-screen.jpg" width="160" alt="Watchlist Detail">

*Watchlist Screen &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; Add to Watchlist Modal &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; Watchlist Detail Screen*

### 🎨 Empty State & Light Theme
<img src="assets/screenshots/watchlist-screen-empty.jpg" width="250" alt="Empty Watchlist">
<img src="assets/screenshots/light-mode-watchlist.jpg" width="250" alt="Light Mode Watchlist">

*Empty Watchlist State &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; Light Theme Watchlist*

</div>

## 🛠️ Technology Stack

<div align="center">

![React Native](https://img.shields.io/badge/React_Native-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Expo](https://img.shields.io/badge/Expo-1B1F23?style=for-the-badge&logo=expo&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![Alpha Vantage](https://img.shields.io/badge/Alpha_Vantage-API-blue?style=for-the-badge)

</div>

### 📋 Assignment Requirements Met
- **✅ React Native**: Built using React Native framework as required
- **✅ Two Main Tabs**: Stocks (Explore) and Watchlist tabs
- **✅ Alpha Vantage API**: All data fetched from Alpha Vantage endpoints
- **✅ Caching**: Smart API response caching with expiration
- **✅ Folder Structure**: Well-organized project structure
- **✅ Third-party Charts**: React Native Chart Kit for line graphs
- **✅ State Handling**: Loading, error, and empty states

### 🔧 Technical Implementation
- **Frontend**: React Native with Expo SDK 54
- **Navigation**: React Navigation v7 (Bottom Tabs + Stack)
- **Charts**: React Native Chart Kit for price visualizations
- **Storage**: AsyncStorage for watchlist persistence
- **HTTP Client**: Axios for API communication
- **API**: Alpha Vantage (Top Gainers/Losers, Company Overview, Ticker Search)
- **State Management**: React Hooks & Context API
- **Styling**: StyleSheet with dynamic theming support

## 🚀 Setup & Installation

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn
- Expo CLI (`npm install -g @expo/cli`)
- Android Studio / Xcode (for emulators)
- Alpha Vantage API Key (free)

### 📋 Installation Steps

1. **Clone the repository**
   ```bash
   git clone https://github.com/Kishan89/Stocks-app.git
   cd groww-stocks-app
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Get Alpha Vantage API Key**
   - Visit: https://www.alphavantage.co/support/#api-key
   - Sign up for free account
   - Get your API key
   - Update `src/config/apiConfig.js` with your API key

4. **Start the development server**
   ```bash
   npx expo start
   ```

5. **Run the app**
   - **Android**: Press `a` or scan QR with Expo Go
   - **iOS**: Press `i` or scan QR with Camera app
   - **Web**: Press `w` for web version

## 📁 Project Structure

```
stocks-app/
├── App.js                     # Main app entry point
├── src/
│   ├── screens/               # Assignment required screens
│   │   ├── ExploreScreen.js       # 🏠 Explore tab (Top Gainers/Losers)
│   │   ├── ProductScreen.js       # 📊 Stock details with charts
│   │   ├── WatchlistScreen.js     # ⭐ Watchlist management
│   │   ├── WatchlistDetailScreen.js # Individual watchlist view
│   │   └── ViewAllScreen.js       # 📋 Paginated stock listings
│   ├── components/            # Reusable UI components
│   │   ├── StockCard.js           # Stock information cards
│   │   ├── WatchlistModal.js      # ➕ Add to watchlist popup
│   │   ├── LineChart.js           # 📈 Price chart component
│   │   └── ThemeToggle.js         # 🌓 Light/Dark mode toggle
│   ├── navigation/
│   │   └── TabNavigator.js        # Bottom tab navigation
│   ├── utils/
│   │   ├── api.js                 # 🌐 Alpha Vantage API calls
│   │   └── cache.js               # 💾 API response caching
│   ├── theme/
│   │   └── ThemeContext.js        # Theme management
│   └── config/
│       └── apiConfig.js           # API configuration
├── assets/
│   └── screenshots/           # App screenshots
├── package.json               # Dependencies
└── app.json                   # Expo config
```

### 📋 Key Assignment Files
- **ExploreScreen.js**: Main tab with Top Gainers/Losers sections
- **WatchlistScreen.js**: Watchlist management with empty states
- **ProductScreen.js**: Stock details with line charts
- **WatchlistModal.js**: Popup for adding stocks to watchlists
- **ViewAllScreen.js**: Paginated view for stock sections
- **api.js**: Alpha Vantage API integration
- **cache.js**: API response caching implementation

## ✅ Assignment Checklist

| Requirement | Status | Implementation |
|-------------|:------:|----------------|
| **React Native App** | ✅ | Built with React Native + Expo |
| **Two Main Tabs** | ✅ | Stocks (Explore) & Watchlist tabs |
| **Explore Screen** | ✅ | Top Gainers & Losers sections with stock cards |
| **Watchlist Screen** | ✅ | Multiple watchlists with empty state |
| **Product Screen** | ✅ | Stock details with line charts |
| **Add to Watchlist Popup** | ✅ | Modal for creating/selecting watchlists |
| **View All Screen** | ✅ | Paginated stock listings |
| **Alpha Vantage API** | ✅ | Top Gainers/Losers, Company Overview, Ticker Search |
| **API Caching** | ✅ | 5-minute cache expiry system |
| **Loading/Error States** | ✅ | Comprehensive state handling |
| **Folder Structure** | ✅ | Well-organized project structure |
| **Third-party Charts** | ✅ | React Native Chart Kit integration |
| **Theme Support** | ✅ | Dynamic Light/Dark mode (Brownie Point) |
| **GitHub Repository** | ✅ | Code pushed to GitHub |
| **Demo Video** | ✅ | Screen recording provided |

## 🔑 API Configuration

### Alpha Vantage Setup
1. **Get API Key**: Visit [Alpha Vantage](https://www.alphavantage.co/support/#api-key)
2. **Sign up** for free account (no credit card required)
3. **Copy your API key**
4. **Update config**: Edit `src/config/apiConfig.js`

```javascript
// src/config/apiConfig.js
export const API_CONFIG = {
  BASE_URL: 'https://www.alphavantage.co/query',
  API_KEY: 'YOUR_API_KEY_HERE', // Replace with your key
  CACHE_DURATION: 5 * 60 * 1000, // 5 minutes
};
```

### 📊 API Endpoints Used
- **Top Gainers/Losers**: `function=TOP_GAINERS_LOSERS`
- **Company Overview**: `function=OVERVIEW&symbol={symbol}`
- **Ticker Search**: `function=SYMBOL_SEARCH&keywords={query}`
- **Time Series**: `function=TIME_SERIES_DAILY&symbol={symbol}`

### ⚡ Rate Limits
- **Free Tier**: 25 requests per day, 5 per minute
- **Caching**: Implemented to minimize API calls
- **Error Handling**: Graceful fallbacks for rate limit exceeded

## 📦 Build & Demo

### 📹 Demo Video
**Watch the complete app demonstration**: [Demo Video Link](https://drive.google.com/file/d/1Lh9CfjEGQkR2rKCCgpHtjIws3e5wVU4_/view?usp=sharing)

### 🛠️ Development
```bash
# Start development server
npx expo start

# Run on Android
npx expo start --android

# Run on iOS
npx expo start --ios
```

### 📱 Production Build
```bash
# Build APK for Android
npx expo build:android

# Build for iOS
npx expo build:ios
```

### 📄 Assignment Deliverables
- ✅ **GitHub Repository**: [Kishan89/Stocks-app](https://github.com/Kishan89/Stocks-app)
- ✅ **APK Download**: [Android APK File](https://drive.google.com/file/d/12_sB2vrHM8ujEjbTwx-BjZkLThUStMKH/view?usp=sharing)
- ✅ **Demo Video**: [Complete app walkthrough](https://drive.google.com/file/d/1Lh9CfjEGQkR2rKCCgpHtjIws3e5wVU4_/view?usp=sharing)
- ✅ **Screenshots**: All major screens documented
- ✅ **Working Code**: Fully functional React Native app

## 🎆 Brownie Points Implemented

### ✨ Additional Features Beyond Basic Requirements
- **🌓 Dynamic Theming**: Light/Dark mode with smooth transitions
- **📱 Responsive Design**: Optimized for different screen sizes
- **🚀 Performance Optimization**: Lazy loading and efficient rendering
- **🎨 Modern UI/UX**: Clean, intuitive interface design
- **💾 Smart Caching**: Intelligent API response management
- **🔍 Enhanced Search**: Debounced search with suggestions
- **📈 Multiple Chart Types**: Various timeframe options
- **⚡ Error Recovery**: Retry mechanisms and fallback states

## 🔗 Links & Resources

- **📱 GitHub Repository**: [https://github.com/Kishan89/Stocks-app](https://github.com/Kishan89/Stocks-app)
- **📹 Demo Video**: [Complete App Walkthrough](https://drive.google.com/file/d/1Lh9CfjEGQkR2rKCCgpHtjIws3e5wVU4_/view?usp=sharing)
- **📊 Alpha Vantage API**: [https://www.alphavantage.co](https://www.alphavantage.co)
- **📱 React Native Docs**: [https://reactnative.dev](https://reactnative.dev)
- **🚀 Expo Documentation**: [https://docs.expo.dev](https://docs.expo.dev)

## 📝 Assignment Notes

### 📈 API Limitations Handled
- **Rate Limiting**: Implemented caching to respect API limits
- **Error States**: Graceful handling of API failures
- **Offline Support**: Cached data available when API is unavailable
- **Loading States**: Skeleton screens during data fetching

### 🎨 UI/UX Considerations
- **Consistent Design**: Uniform styling across all screens
- **Accessibility**: Proper contrast ratios and touch targets
- **Performance**: Optimized FlatList rendering for large datasets
- **Navigation**: Intuitive tab-based navigation structure

---

<div align="center">

**💼 React Native SDE Intern Assignment**

**Built with ❤️ using React Native & Expo**

⭐ **All assignment requirements successfully implemented!**

</div>
