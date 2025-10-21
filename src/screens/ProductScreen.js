import React, { useState, useEffect, useLayoutEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
  SafeAreaView,
  FlatList,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useNavigation } from '@react-navigation/native';
import { useTheme } from '../theme/ThemeContext';
import { SafeContainer } from '../components/SafeContainer';
import { LineChart } from '../components/LineChart';
import { WatchlistModal } from '../components/WatchlistModal';
import { useFetch } from '../hooks/useFetch';
import { fetchCompanyOverview, fetchDailyPrices } from '../utils/api';

export const ProductScreen = ({ route }) => {
  const { stock } = route.params;
  const { theme } = useTheme();
  const navigation = useNavigation();
  const [isInWatchlist, setIsInWatchlist] = useState(false);
  const [showWatchlistModal, setShowWatchlistModal] = useState(false);

  const { data: companyData, loading: companyLoading } = useFetch(
    () => fetchCompanyOverview(stock.ticker),
    [stock.ticker]
  );

  const { data: priceData, loading: priceLoading } = useFetch(
    () => fetchDailyPrices(stock.ticker),
    [stock.ticker]
  );


  useEffect(() => {
    checkWatchlistStatus();
  }, []);

  useLayoutEffect(() => {
    navigation.setOptions({
      headerRight: () => (
        <TouchableOpacity
          onPress={() => setShowWatchlistModal(true)}
          style={{ marginRight: 16 }}
        >
          <Ionicons
            name={isInWatchlist ? 'bookmark' : 'bookmark-outline'}
            size={24}
            color={theme.text}
          />
        </TouchableOpacity>
      ),
    });
  }, [navigation, isInWatchlist, theme.text]);

  const checkWatchlistStatus = async () => {
    try {
      const savedWatchlists = await AsyncStorage.getItem('watchlists');
      if (savedWatchlists) {
        const watchlists = JSON.parse(savedWatchlists);
        const inWatchlist = watchlists.some(wl =>
          wl.stocks.some(s => s.ticker === stock.ticker)
        );
        setIsInWatchlist(inWatchlist);
      }
    } catch (error) {
      console.error('Error checking watchlist status:', error);
    }
  };

  const prepareChartData = () => {
    if (!priceData) {
      return { data: [], labels: [] };
    }

    const timeSeries = priceData['Time Series (Daily)'];
    if (!timeSeries) {
      return { data: [], labels: [] };
    }

    const dates = Object.keys(timeSeries).slice(0, 30).reverse();
    
    const data = dates.map(date => parseFloat(timeSeries[date]['4. close']));
    const labels = dates.map(date => {
      const d = new Date(date);
      return `${d.getMonth() + 1}/${d.getDate()}`;
    });

    return { data, labels };
  };

  const isPositive = parseFloat(stock.change_percentage?.replace('%', '') || '0') >= 0;
  const { data: chartData, labels: chartLabels } = prepareChartData();

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: theme.background,
    },
    header: {
      backgroundColor: theme.card,
      marginHorizontal: 16,
      marginVertical: 8,
      marginTop: 4,
      padding: 20,
      borderRadius: 8,
      borderWidth: 0.5,
      borderColor: theme.border,
      shadowColor: '#000000',
      shadowOffset: { width: 0, height: 1 },
      shadowOpacity: 0.1,
      shadowRadius: 2,
      elevation: 2,
    },
    stockHeader: {
      flexDirection: 'row',
      alignItems: 'center',
      marginBottom: 16,
    },
    iconContainer: {
      width: 50,
      height: 50,
      borderRadius: 25,
      backgroundColor: theme.primary,
      alignItems: 'center',
      justifyContent: 'center',
      marginRight: 16,
    },
    stockInfo: {
      flex: 1,
    },
    ticker: {
      fontSize: 20,
      fontWeight: '700',
      color: theme.text,
      marginBottom: 2,
    },
    companyName: {
      fontSize: 14,
      color: theme.textSecondary,
    },
    priceContainer: {
      alignItems: 'flex-start',
    },
    price: {
      fontSize: 28,
      fontWeight: '700',
      color: theme.text,
      marginBottom: 4,
    },
    change: {
      fontSize: 16,
      fontWeight: '500',
      color: isPositive ? theme.success : theme.danger,
    },
    watchlistButton: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: theme.primary,
      paddingHorizontal: 20,
      paddingVertical: 12,
      borderRadius: 25,
      marginTop: 16,
      alignSelf: 'flex-start',
    },
    watchlistButtonText: {
      color: 'white',
      fontSize: 14,
      fontWeight: '600',
      marginLeft: 8,
    },
    content: {
      flex: 1,
    },
    section: {
      backgroundColor: theme.card,
      margin: 16,
      padding: 18,
      borderRadius: 8,
      borderWidth: 0.5,
      borderColor: theme.border,
      shadowColor: '#000000',
      shadowOffset: { width: 0, height: 1 },
      shadowOpacity: 0.1,
      shadowRadius: 2,
      elevation: 2,
    },
    sectionTitle: {
      fontSize: 18,
      fontWeight: '600',
      color: theme.text,
      marginBottom: 12,
    },
    infoRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      paddingVertical: 8,
      borderBottomWidth: 1,
      borderBottomColor: theme.border,
    },
    infoLabel: {
      fontSize: 14,
      color: theme.textSecondary,
    },
    infoValue: {
      fontSize: 14,
      color: theme.text,
      fontWeight: '500',
    },
    loadingContainer: {
      padding: 20,
      alignItems: 'center',
      backgroundColor: theme.background,
    },
    loadingText: {
      color: theme.text,
      marginTop: 8,
      fontSize: 14,
      fontWeight: '500',
    },
  });

  const renderInfoRow = (label, value) => (
    <View style={styles.infoRow}>
      <Text style={styles.infoLabel}>{label}</Text>
      <Text style={styles.infoValue}>{value || 'N/A'}</Text>
    </View>
  );

  return (
    <SafeContainer>
      <View style={styles.header}>
        <View style={styles.stockHeader}>
          <View style={styles.iconContainer}>
            <Ionicons name="trending-up" size={24} color="white" />
          </View>
          <View style={styles.stockInfo}>
            <Text style={styles.ticker}>{stock.ticker}</Text>
            {companyData?.Name && (
              <Text style={styles.companyName}>{companyData.Name}</Text>
            )}
          </View>
        </View>
        
        <View style={styles.priceContainer}>
          <Text style={styles.price}>${stock.price}</Text>
          <Text style={styles.change}>
            {isPositive ? '+' : ''}{stock.change_amount} ({stock.change_percentage})
          </Text>
        </View>
        
      </View>

      <ScrollView style={styles.content}>
        {priceLoading ? (
          <View style={styles.loadingContainer}>
            <ActivityIndicator size="large" color={theme.primary} />
            <Text style={styles.loadingText}>Loading chart...</Text>
          </View>
        ) : chartData.length > 0 ? (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Price Chart (30 Days)</Text>
            <LineChart data={chartData} labels={chartLabels} />
          </View>
        ) : null}

        {companyLoading ? (
          <View style={styles.loadingContainer}>
            <ActivityIndicator size="large" color={theme.primary} />
            <Text style={styles.loadingText}>Loading company data...</Text>
          </View>
        ) : companyData ? (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Company Overview</Text>
            {renderInfoRow('Market Cap', companyData.MarketCapitalization)}
            {renderInfoRow('P/E Ratio', companyData.PERatio)}
            {renderInfoRow('Dividend Yield', companyData.DividendYield)}
            {renderInfoRow('52 Week High', companyData['52WeekHigh'])}
            {renderInfoRow('52 Week Low', companyData['52WeekLow'])}
            {renderInfoRow('Industry', companyData.Industry)}
            {renderInfoRow('Sector', companyData.Sector)}
          </View>
        ) : null}

        {companyData?.Description && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>About</Text>
            <Text style={[styles.infoValue, { lineHeight: 20 }]}>
              {companyData.Description}
            </Text>
          </View>
        )}
      </ScrollView>

      <WatchlistModal
        visible={showWatchlistModal}
        onClose={() => {
          setShowWatchlistModal(false);
          checkWatchlistStatus();
        }}
        stock={stock}
      />
    </SafeContainer>
  );
};
