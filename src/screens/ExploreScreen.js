import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  FlatList,
  StyleSheet,
  RefreshControl,
  ActivityIndicator,
  TextInput,
  SafeAreaView,
  Image,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../theme/ThemeContext';
import { ThemeToggle } from '../components/ThemeToggle';
import { SafeContainer } from '../components/SafeContainer';
import { StockCard } from '../components/StockCard';
import { useFetch } from '../hooks/useFetch';
import { fetchTopGainersLosers } from '../utils/api';

export const ExploreScreen = () => {
  const { theme } = useTheme();
  const navigation = useNavigation();
  const [searchQuery, setSearchQuery] = useState('');
  const { data, loading, error, refetch } = useFetch(fetchTopGainersLosers, []);

  const allGainers = Array.isArray(data?.top_gainers) ? data.top_gainers : [];
  const allLosers = Array.isArray(data?.top_losers) ? data.top_losers : [];
  
  const filteredGainers = searchQuery 
    ? allGainers.filter(stock => 
        stock.ticker.toLowerCase().includes(searchQuery.toLowerCase())
      ) : allGainers.slice(0, 4);
    
  const filteredLosers = searchQuery 
    ? allLosers.filter(stock => 
        stock.ticker.toLowerCase().includes(searchQuery.toLowerCase())
         ) : allLosers.slice(0, 6);

  const handleStockPress = (stock) => {
    navigation.navigate('Product', { stock });
  };

  const handleViewAll = (type) => {
    navigation.navigate('ViewAll', { type, data: data?.[type] || [] });
  };

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: theme.background,
    },
    header: {
      backgroundColor: theme.surface,
      paddingHorizontal: 16,
      paddingTop: 8,
      paddingBottom: 16,
      borderBottomWidth: 1,
      borderBottomColor: theme.border,
    },
    headerTop: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: 20,
    },
    logoContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      flex: 1,
    },
    appTitle: {
      fontSize: 24,
      fontWeight: '700',
      color: theme.text,
    },
    searchContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: theme.searchBackground,
      borderRadius: 8,
      paddingHorizontal: 12,
      paddingVertical: 8,
      marginBottom: 4,
      borderWidth: 0.5,
      borderColor: theme.border,
      height: 36,
    },
    searchIcon: {
      marginRight: 8,
    },
    searchInput: {
      flex: 1,
      fontSize: 14,
      color: theme.text,
      fontWeight: '400',
      paddingVertical: 0,
    },
    cancelButton: {
      paddingLeft: 12,
    },
    cancelText: {
      color: theme.text,
      fontSize: 14,
      fontWeight: '500',
    },
    scrollContent: {
      paddingHorizontal: 16,
      paddingBottom: 24,
    },
    sectionHeader: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: 16,
      marginTop: 24,
    },
    sectionTitle: {
      fontSize: 20,
      fontWeight: '700',
      color: theme.text,
    },
    viewAllButton: {
      paddingHorizontal: 0,
      paddingVertical: 4,
    },
    viewAllText: {
      color: theme.primary,
      fontSize: 14,
      fontWeight: '600',
    },
    searchResultsContainer: {
      marginTop: 16,
    },
    searchResultsTitle: {
      fontSize: 18,
      fontWeight: '600',
      color: theme.text,
      marginBottom: 12,
    },
    noResultsContainer: {
      alignItems: 'center',
      paddingVertical: 40,
    },
    noResultsText: {
      fontSize: 16,
      color: theme.textSecondary,
      textAlign: 'center',
    },
    grid: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      justifyContent: 'space-between',
      paddingHorizontal: 8,
    },
    gridItem: {
      width: '48%',
      marginBottom: 12,
    },
    loadingContainer: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
      backgroundColor: theme.background,
      paddingHorizontal: 20,
    },
    errorContainer: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
      padding: 20,
      backgroundColor: theme.background,
    },
    errorText: {
      fontSize: 16,
      color: theme.danger,
      textAlign: 'center',
      marginBottom: 8,
      fontWeight: '600',
    },
    errorSubtext: {
      fontSize: 14,
      color: theme.textSecondary,
      textAlign: 'center',
      marginBottom: 16,
    },
    retryButton: {
      backgroundColor: theme.primary,
      paddingHorizontal: 20,
      paddingVertical: 10,
      borderRadius: 8,
    },
    retryButtonText: {
      color: 'white',
      fontSize: 16,
      fontWeight: '500',
    },
  });

  if (loading) {
    return (
      <SafeContainer>
        <View style={styles.header}>
          <View style={styles.headerTop}>
            <View style={styles.logoContainer}>
              <Text style={styles.appTitle}>Stocks App</Text>
            </View>
            <ThemeToggle />
          </View>
        </View>
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color={theme.primary} />
          <Text style={{ 
            color: theme.text, 
            marginTop: 16, 
            fontSize: 16,
            fontWeight: '500' 
          }}>Loading market data...</Text>
        </View>
      </SafeContainer>
    );
  }

  if (error) {
    return (
      <SafeContainer>
        <View style={styles.header}>
          <View style={styles.headerTop}>
            <View style={styles.logoContainer}>
              <Text style={styles.appTitle}>Stocks App</Text>
            </View>
            <ThemeToggle />
          </View>
        </View>
        <View style={styles.errorContainer}>
          <Text style={styles.errorText}>Failed to load market data</Text>
          <Text style={styles.errorSubtext}>{error}</Text>
          <TouchableOpacity style={styles.retryButton} onPress={refetch}>
            <Text style={styles.retryButtonText}>Retry</Text>
          </TouchableOpacity>
        </View>
      </SafeContainer>
    );
  }

  const renderStockGrid = (stocks) => (
    <View style={styles.grid}>
      {stocks.map((stock, index) => (
        <View key={stock.ticker} style={styles.gridItem}>
          <StockCard stock={stock} onPress={handleStockPress} />
        </View>
      ))}
    </View>
  );

  const renderSearchResults = () => {
    const allResults = [...filteredGainers, ...filteredLosers];
    
    if (searchQuery && allResults.length === 0) {
      return (
        <View style={styles.noResultsContainer}>
          <Text style={styles.noResultsText}>
            No stocks found for "{searchQuery}"
          </Text>
        </View>
      );
    }
    
    if (searchQuery && allResults.length > 0) {
      return (
        <View style={styles.searchResultsContainer}>
          <Text style={styles.searchResultsTitle}>
            Search Results ({allResults.length})
          </Text>
          <View style={styles.grid}>
            {allResults.slice(0, 10).map((stock, index) => (
              <View key={stock.ticker} style={styles.gridItem}>
                <StockCard stock={stock} onPress={handleStockPress} />
              </View>
            ))}
          </View>
        </View>
      );
    }
    
    return null;
  };

  return (
    <SafeContainer>
      <View style={styles.header}>
        <View style={styles.headerTop}>
          <View style={styles.logoContainer}>
            <Text style={styles.appTitle}>Stocks App</Text>
          </View>
          <ThemeToggle />
        </View>
        <View style={styles.searchContainer}>
          <Ionicons 
            name="search" 
            size={16} 
            color={theme.textSecondary} 
            style={styles.searchIcon}
          />
          <TextInput
            style={styles.searchInput}
            placeholder="Search here..."
            placeholderTextColor={theme.textSecondary}
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
          {searchQuery.length > 0 && (
            <TouchableOpacity 
              style={styles.cancelButton}
              onPress={() => setSearchQuery('')}
            >
              <Text style={styles.cancelText}>Cancel</Text>
            </TouchableOpacity>
          )}
        </View>
      </View>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        refreshControl={
          <RefreshControl
            refreshing={loading}
            onRefresh={refetch}
            tintColor={theme.primary}
          />
        }
        showsVerticalScrollIndicator={false}
      >
        {renderSearchResults()}
        
        {!searchQuery && (
          <>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Top Gainers</Text>
              <TouchableOpacity
                style={styles.viewAllButton}
                onPress={() => handleViewAll('top_gainers')}
              >
                <Text style={styles.viewAllText}>View All</Text>
              </TouchableOpacity>
            </View>
            {renderStockGrid(filteredGainers)}

            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Top Losers</Text>
              <TouchableOpacity
                style={styles.viewAllButton}
                onPress={() => handleViewAll('top_losers')}
              >
                <Text style={styles.viewAllText}>View All</Text>
              </TouchableOpacity>
            </View>
            {renderStockGrid(filteredLosers)}
          </>
        )}
      </ScrollView>
    </SafeContainer>
  );
};
