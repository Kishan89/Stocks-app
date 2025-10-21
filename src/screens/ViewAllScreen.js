import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  ActivityIndicator,
  SafeAreaView,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useTheme } from '../theme/ThemeContext';
import { SafeContainer } from '../components/SafeContainer';
import { StockCard } from '../components/StockCard';

export const ViewAllScreen = ({ route }) => {
  const { type, data } = route.params;
  const { theme } = useTheme();
  const navigation = useNavigation();
  const [stocks, setStocks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [page, setPage] = useState(1);
  const [showAll, setShowAll] = useState(true);
  const itemsPerPage = 8;

  useEffect(() => {
    navigation.setOptions({
      title: type === 'top_gainers' ? 'Top Gainers' : 'Top Losers',
    });
    loadInitialData();
  }, [showAll]);

  const loadInitialData = () => {
    if (showAll) {
      setStocks(data);
    } else {
      const initialStocks = data.slice(0, itemsPerPage);
      setStocks(initialStocks);
    }
  };

  const loadMoreData = () => {
    if (loading || stocks.length >= data.length) return;
    
    setLoading(true);
    
    setTimeout(() => {
      const startIndex = page * itemsPerPage;
      const endIndex = startIndex + itemsPerPage;
      const newStocks = data.slice(startIndex, endIndex);
      
      if (newStocks.length > 0) {
        setStocks(prevStocks => {
          const updatedStocks = [...prevStocks, ...newStocks];
          return updatedStocks;
        });
        setPage(prevPage => prevPage + 1);
      }
      
      setLoading(false);
    }, 800);
  };

  const handleStockPress = (stock) => {
    navigation.navigate('Product', { stock });
  };

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: theme.background,
    },
    list: {
      paddingHorizontal: 16,
      paddingVertical: 8,
      paddingTop: 4,
    },
    row: {
      justifyContent: 'space-between',
      paddingHorizontal: 8,
    },
    stockItem: {
      width: '48%',
      marginBottom: 12,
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
    emptyContainer: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
      padding: 20,
      backgroundColor: theme.background,
    },
    emptyText: {
      fontSize: 16,
      color: theme.text,
      textAlign: 'center',
      fontWeight: '500',
    },
    footer: {
      paddingVertical: 20,
      alignItems: 'center',
    },
    paginationInfo: {
      padding: 16,
      alignItems: 'center',
      backgroundColor: theme.surface,
      borderTopWidth: 1,
      borderTopColor: theme.border,
    },
    paginationText: {
      fontSize: 14,
      color: theme.textSecondary,
    },
  });

  const renderStockItem = ({ item }) => (
    <View style={styles.stockItem}>
      <StockCard stock={item} onPress={handleStockPress} />
    </View>
  );

  const renderFooter = () => {
    if (!loading) return null;
    
    return (
      <View style={styles.footer}>
        <ActivityIndicator size="small" color={theme.primary} />
        <Text style={styles.loadingText}>Loading more...</Text>
      </View>
    );
  };

  const renderEmpty = () => (
    <View style={styles.emptyContainer}>
      <Text style={styles.emptyText}>No stocks available</Text>
    </View>
  );

  return (
    <SafeContainer>
      <FlatList
        data={stocks}
        renderItem={renderStockItem}
        keyExtractor={(item, index) => `${item.ticker}-${index}`}
        numColumns={2}
        columnWrapperStyle={stocks.length > 1 ? styles.row : null}
        contentContainerStyle={stocks.length === 0 ? { flex: 1 } : styles.list}
        onEndReached={showAll ? null : loadMoreData}
        onEndReachedThreshold={showAll ? null : 0.1}
        ListFooterComponent={renderFooter}
        ListEmptyComponent={renderEmpty}
        showsVerticalScrollIndicator={false}
      />
      {stocks.length > 0 && (
        <View style={styles.paginationInfo}>
          <Text style={styles.paginationText}>
            Showing {stocks.length} of {data.length} stocks
          </Text>
        </View>
      )}
    </SafeContainer>
  );
};
