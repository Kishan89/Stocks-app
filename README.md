# 📈 Groww Stocks App

<div align="center">

![Groww Stocks App](./assets/images/app-banner.jpg)

**A modern React Native stock tracking app built with Expo**

[![GitHub Repository](https://img.shields.io/badge/GitHub-Repository-black?style=for-the-badge&logo=github)](https://github.com/yourusername/groww-stocks-app)
[![Live Demo](https://img.shields.io/badge/Live-Demo-green?style=for-the-badge&logo=expo)](https://expo.dev/@yourusername/groww-stocks-app)
[![Screen Recording](https://img.shields.io/badge/Screen-Recording-red?style=for-the-badge&logo=youtube)](https://youtu.be/your-demo-video)

</div>

## 🌟 Features

- **📊 Real-time Stock Data** - Live market data with top gainers and losers
- **📱 Modern UI/UX** - Clean interface with light/dark theme support
- **⭐ Smart Watchlists** - Create and manage multiple personalized watchlists
- **📈 Interactive Charts** - Beautiful line charts with multiple timeframes
- **🔍 Detailed Analytics** - Comprehensive company information and fundamentals
- **💾 Offline Support** - Smart caching with automatic data refresh
- **🚀 Smooth Navigation** - Intuitive tab-based navigation with stack screens
- **🎨 Theme Toggle** - Seamless switching between light and dark modes
- **📱 Cross Platform** - Works on iOS, Android, and Web

## 📱 Screenshots

### 🏠 Main App Screens

<div align="center">

| Explore Screen | Watchlist Screen | Stock Details |
|:--------------:|:----------------:|:-------------:|
| ![Explore Screen](./assets/screenshots/explore-screen.jpg) | ![Watchlist Screen](./assets/screenshots/watchlist-screen.jpg) | ![Stock Details](./assets/screenshots/stock-details.jpg) |
| *Browse top gainers & losers* | *Manage your watchlists* | *Detailed stock information* |

</div>

### 📊 Additional Features

<div align="center">

| View All Stocks | Watchlist Modal | Stock Chart |
|:---------------:|:---------------:|:------------:|
| ![View All](./assets/screenshots/view-all-screen.jpg) | ![Watchlist Modal](./assets/screenshots/watchlist-modal.jpg) | ![Stock Chart](./assets/screenshots/stock-details-chart.jpg) |
| *Paginated stock listings* | *Add to watchlist* | *Interactive price charts* |

</div>

### 🎯 User Experience

<div align="center">

| Splash Screen | Theme Toggle | Empty States |
|:-------------:|:--------------:|:--------------:|
| ![Splash](./assets/screenshots/splash-screen.jpg) | ![Theme Toggle](./assets/screenshots/theme-toggle-light.jpg) | ![Empty Watchlist](./assets/screenshots/empty-watchlist.jpg) |
| *Beautiful app launch* | *Light/Dark mode switching* | *Helpful empty states* |

</div>

### 🌓 Theme Variations

<div align="center">

| Light Mode | Dark Mode | Watchlist Detail |
|:----------:|:---------:|:----------------:|
| ![Light Theme](./assets/screenshots/theme-toggle-light.jpg) | ![Dark Theme](./assets/screenshots/theme-toggle-dark.jpg) | ![Watchlist Detail](./assets/screenshots/watchlist-detail-screen.jpg) |
| *Clean light interface* | *Easy on eyes dark mode* | *Individual watchlist view* |

</div>

### 🔄 App States

<div align="center">

| Loading States | Error Handling |
|:--------------:|:--------------:|
| ![Loading](./assets/screenshots/loading-states.jpg) | ![Error](./assets/screenshots/error-handling.jpg) |
| *Smooth loading experience* | *Graceful error recovery* |

</div>

## 🛠️ Tech Stack

<div align="center">

![React Native](https://img.shields.io/badge/React_Native-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Expo](https://img.shields.io/badge/Expo-1B1F23?style=for-the-badge&logo=expo&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![React Navigation](https://img.shields.io/badge/React_Navigation-6200EA?style=for-the-badge&logo=react&logoColor=white)

</div>

- **Frontend**: React Native with Expo SDK
- **Navigation**: React Navigation v6 with Tab & Stack Navigators
- **Charts**: React Native Chart Kit for interactive visualizations
- **Storage**: AsyncStorage for local data persistence
- **HTTP Client**: Axios for API communication
- **API**: Alpha Vantage for real-time stock market data
- **State Management**: React Hooks & Context API
- **Styling**: StyleSheet with dynamic theming

## 🚀 Quick Start

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn
- Expo CLI
- iOS Simulator / Android Emulator (optional)

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/groww-stocks-app.git
   cd groww-stocks-app
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   ```

3. **Configure API Key**
   ```bash
   # Get your free API key from Alpha Vantage
   # Visit: https://www.alphavantage.co/support/#api-key
   
   # Create .env file
   echo "ALPHA_VANTAGE_API_KEY=your_api_key_here" > .env
   ```

4. **Start the development server**
   ```bash
   npx expo start
   ```

5. **Run on device/simulator**
   - **iOS**: Press `i` or scan QR code with Camera app
   - **Android**: Press `a` or scan QR code with Expo Go app
   - **Web**: Press `w` to open in browser

## 📁 Project Structure

```
groww-stocks-app/
├── 📱 App.js                    # Main app entry point
├── 📁 src/
│   ├── 📁 screens/              # Screen components
│   │   ├── 🏠 ExploreScreen.js      # Home/Explore tab
│   │   ├── 📊 ProductScreen.js      # Stock details screen
│   │   ├── ⭐ WatchlistScreen.js    # Watchlist management
│   │   ├── 📋 WatchlistDetailScreen.js # Individual watchlist
│   │   └── 📜 ViewAllScreen.js      # Paginated stock list
│   ├── 📁 components/           # Reusable UI components
│   │   ├── 🎴 StockCard.js          # Stock display card
│   │   ├── 📝 WatchlistModal.js     # Add to watchlist modal
│   │   ├── 📈 LineChart.js          # Chart component
│   │   ├── 🎨 ThemeToggle.js        # Theme switcher
│   │   ├── 🚀 SplashScreen.js       # App launch screen
│   │   ├── 📰 NewsCard.js           # News display card
│   │   ├── 🔄 TimeframeSelector.js  # Chart timeframe picker
│   │   ├── 🛡️ SafeContainer.js      # Safe area wrapper
│   │   ├── 🎯 LogoIcon.js           # App logo component
│   │   └── 📡 ApiStatusIndicator.js # API status display
│   ├── 📁 navigation/           # Navigation setup
│   │   └── 🧭 TabNavigator.js       # Bottom tab navigator
│   ├── 📁 hooks/                # Custom React hooks
│   │   └── 🎣 useFetch.js           # Data fetching hook
│   ├── 📁 utils/                # Utility functions
│   │   ├── 🌐 api.js                # API service layer
│   │   ├── 💾 cache.js              # Caching utilities
│   │   └── 📊 mockData.js           # Mock data for testing
│   ├── 📁 theme/                # Theme configuration
│   │   ├── 🎨 colors.js             # Color palette
│   │   └── 🌓 ThemeContext.js       # Theme context provider
│   └── 📁 config/               # App configuration
│       └── ⚙️ apiConfig.js          # API configuration
├── 📁 assets/                   # Static assets
│   ├── 📁 images/               # App images & icons
│   └── 📁 screenshots/          # App screenshots
├── 📄 package.json              # Dependencies & scripts
├── 📄 app.json                  # Expo configuration
├── 📄 eas.json                  # EAS Build configuration
└── 📖 README.md                 # Project documentation
```

## 🎯 Key Features Implemented

| Feature | Status | Description |
|---------|:------:|-------------|
| 🏠 **Bottom Tab Navigation** | ✅ | Stocks & Watchlist tabs with smooth transitions |
| 📊 **Real-time Stock Data** | ✅ | Top gainers/losers from Alpha Vantage API |
| 🎴 **Stock Cards** | ✅ | Beautiful cards with price and percentage change |
| 📜 **Pagination** | ✅ | Efficient loading of large stock lists |
| 📈 **Interactive Charts** | ✅ | Line charts with multiple timeframes |
| ⭐ **Watchlist Management** | ✅ | Create, edit, and manage multiple watchlists |
| 🌓 **Theme Toggle** | ✅ | Seamless light/dark mode switching |
| 💾 **Smart Caching** | ✅ | 5-minute cache expiry with offline support |
| 🔄 **Loading States** | ✅ | Skeleton screens and loading indicators |
| ❌ **Error Handling** | ✅ | Comprehensive error states with retry options |
| 💾 **Data Persistence** | ✅ | Local storage for watchlists and preferences |
| 📱 **Responsive Design** | ✅ | Works across different screen sizes |

## 🔧 Configuration

### API Setup
1. Visit [Alpha Vantage](https://www.alphavantage.co/support/#api-key)
2. Sign up for a free account
3. Get your API key
4. Add it to your `.env` file or `src/config/apiConfig.js`

### Environment Variables
```bash
# .env
ALPHA_VANTAGE_API_KEY=your_api_key_here
```

### Build Configuration
```json
// eas.json
{
  "cli": {
    "version": ">= 5.2.0"
  },
  "build": {
    "development": {
      "developmentClient": true,
      "distribution": "internal"
    },
    "preview": {
      "distribution": "internal"
    },
    "production": {}
  }
}
```

## 🚀 Deployment

### Development
```bash
# Start Expo development server
npx expo start

# Run on specific platform
npx expo start --ios
npx expo start --android
npx expo start --web
```

### Production Build
```bash
# Install EAS CLI
npm install -g @expo/eas-cli

# Configure EAS
eas build:configure

# Build for production
eas build --platform all
```

### Deployment Targets
- **📱 Expo Go** - Development and testing
- **🏗️ EAS Build** - Production builds
- **🍎 App Store** - iOS distribution
- **🤖 Google Play** - Android distribution
- **🌐 Web** - Progressive Web App

## 🤝 Contributing

We welcome contributions! Please follow these steps:

1. **Fork the repository**
   ```bash
   git fork https://github.com/yourusername/groww-stocks-app.git
   ```

2. **Create a feature branch**
   ```bash
   git checkout -b feature/amazing-feature
   ```

3. **Make your changes**
   - Follow the existing code style
   - Add tests if applicable
   - Update documentation

4. **Commit your changes**
   ```bash
   git commit -m 'Add some amazing feature'
   ```

5. **Push to the branch**
   ```bash
   git push origin feature/amazing-feature
   ```

6. **Open a Pull Request**

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🔗 Links

- **📱 GitHub Repository**: [https://github.com/yourusername/groww-stocks-app](https://github.com/yourusername/groww-stocks-app)
- **🚀 Live Demo**: [https://expo.dev/@yourusername/groww-stocks-app](https://expo.dev/@yourusername/groww-stocks-app)
- **📹 Screen Recording**: [https://youtu.be/your-demo-video](https://youtu.be/your-demo-video)
- **📊 Alpha Vantage API**: [https://www.alphavantage.co](https://www.alphavantage.co)
- **📱 Expo Documentation**: [https://docs.expo.dev](https://docs.expo.dev)

## 📞 Support

If you have any questions or need help, please:

1. Check the [Issues](https://github.com/yourusername/groww-stocks-app/issues) page
2. Create a new issue if your problem isn't already reported
3. Join our [Discord community](https://discord.gg/your-server) for real-time help

---

<div align="center">

**Made with ❤️ by [Your Name](https://github.com/yourusername)**

⭐ Star this repo if you found it helpful!

</div>
