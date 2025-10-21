import React, { useState, useEffect } from 'react';
import { View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { NavigationContainer, DefaultTheme, DarkTheme } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { ThemeProvider, useTheme } from './src/theme/ThemeContext';
import { TabNavigator } from './src/navigation/TabNavigator';
import { ProductScreen } from './src/screens/ProductScreen';
import { ViewAllScreen } from './src/screens/ViewAllScreen';
import { WatchlistDetailScreen } from './src/screens/WatchlistDetailScreen';
import { SplashScreen } from './src/components/SplashScreen';

const Stack = createNativeStackNavigator();

const AppNavigator = () => {
  const { theme, isDark } = useTheme();
  const [showSplash, setShowSplash] = useState(true);


  if (showSplash) {
    return <SplashScreen onFinish={() => setShowSplash(false)} />;
  }

  const CustomLightTheme = {
    ...DefaultTheme,
    colors: {
      ...DefaultTheme.colors,
      background: '#FAFAFA',
      card: '#FFFFFF',
      text: '#111827',
      border: '#E5E7EB',
    },
  };

  const CustomDarkTheme = {
    ...DarkTheme,
    colors: {
      ...DarkTheme.colors,
      background: '#000000',
      card: '#000000',
      text: '#FFFFFF',
      border: '#1A1A1A',
    },
  };

  return (
    <View style={{ flex: 1, backgroundColor: isDark ? '#000000' : '#FAFAFA' }}>
      <NavigationContainer theme={isDark ? CustomDarkTheme : CustomLightTheme}>
        <StatusBar 
          style={isDark ? 'light' : 'dark'} 
          backgroundColor={isDark ? '#000000' : '#FAFAFA'}
          translucent={false}
          animated={true}
          hideTransitionAnimation="fade"
        />
      <Stack.Navigator
        screenOptions={{
          headerStyle: {
            backgroundColor: theme.surface,
          },
          headerTintColor: theme.text,
          headerTitleStyle: {
            fontWeight: '600',
          },
          animation: 'slide_from_right',
          animationDuration: 150,
          gestureEnabled: true,
        }}
      >
        <Stack.Screen
          name="Main"
          component={TabNavigator}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="Product"
          component={ProductScreen}
          options={{ title: 'Details Screen' }}
        />
        <Stack.Screen
          name="ViewAll"
          component={ViewAllScreen}
          options={{ title: 'All Stocks' }}
        />
        <Stack.Screen
          name="WatchlistDetail"
          component={WatchlistDetailScreen}
          options={{ title: 'Watchlist' }}
        />
      </Stack.Navigator>
      </NavigationContainer>
    </View>
  );
};

export default function App() {
  return (
    <SafeAreaProvider>
      <ThemeProvider>
        <AppNavigator />
      </ThemeProvider>
    </SafeAreaProvider>
  );
}
