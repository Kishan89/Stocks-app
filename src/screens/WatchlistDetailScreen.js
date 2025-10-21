import React from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  SafeAreaView,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../theme/ThemeContext';
import { SafeContainer } from '../components/SafeContainer';
import { StockCard } from '../components/StockCard';

export const WatchlistDetailScreen = ({ route }) => {
  const { watchlist } = route.params;
  const { theme } = useTheme();
  const navigation = useNavigation();

  React.useEffect(() => {
    navigation.setOptions({
      title: watchlist.name,
    });
  }, [navigation, watchlist.name]);

  const handleStockPress = (stock) => {
    navigation.navigate('Product', { stock });
  };

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: theme.background,
    },
    header: {
      backgroundColor: theme.surface,
      paddingHorizontal: 16,
      paddingVertical: 8,
      borderBottomWidth: 1,
      borderBottomColor: theme.border,
    },
    stockCount: {
      fontSize: 16,
      color: theme.textSecondary,
      textAlign: 'center',
    },
    list: {
      padding: 16,
    },
    emptyContainer: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
      padding: 20,
    },
    emptyIcon: {
      marginBottom: 16,
    },
    emptyTitle: {
      fontSize: 20,
      fontWeight: '600',
      color: theme.text,
      marginBottom: 8,
    },
    emptySubtitle: {
      fontSize: 16,
      color: theme.textSecondary,
      textAlign: 'center',
      lineHeight: 22,
    },
    row: {
      justifyContent: 'space-between',
      paddingHorizontal: 8,
    },
    stockItem: {
      width: '48%',
      marginBottom: 12,
    },
  });

  const renderStockItem = ({ item }) => (
    <View style={styles.stockItem}>
      <StockCard stock={item} onPress={handleStockPress} />
    </View>
  );

  const renderEmpty = () => (
    <View style={styles.emptyContainer}>
      <Ionicons
        name="add-circle-outline"
        size={64}
        color={theme.textSecondary}
        style={styles.emptyIcon}
      />
      <Text style={styles.emptyTitle}>Empty Watchlist</Text>
      <Text style={styles.emptySubtitle}>
        Add stocks to this watchlist from the Explore tab
      </Text>
    </View>
  );

  return (
    <SafeContainer>
      <View style={styles.header}>
        <Text style={styles.stockCount}>
          {watchlist.stocks.length} stocks in this watchlist
        </Text>
      </View>
      
      <FlatList
        data={watchlist.stocks}
        renderItem={renderStockItem}
        keyExtractor={(item) => item.ticker}
        numColumns={2}
        columnWrapperStyle={watchlist.stocks.length > 1 ? styles.row : null}
        contentContainerStyle={watchlist.stocks.length === 0 ? { flex: 1 } : styles.list}
        ListEmptyComponent={renderEmpty}
        showsVerticalScrollIndicator={false}
      />
    </SafeContainer>
  );
};
