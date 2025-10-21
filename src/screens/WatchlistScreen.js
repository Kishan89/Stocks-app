import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import { useCallback, useState } from 'react';
import {
  Alert,
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View
} from 'react-native';
import { SafeContainer } from '../components/SafeContainer';
import { useTheme } from '../theme/ThemeContext';

export const WatchlistScreen = () => {
  const { theme } = useTheme();
  const navigation = useNavigation();
  const [watchlists, setWatchlists] = useState([]);

  useFocusEffect(
    useCallback(() => {
      loadWatchlists();
    }, [])
  );

  const loadWatchlists = async () => {
    try {
      const savedWatchlists = await AsyncStorage.getItem('watchlists');
      if (savedWatchlists) {
        const parsedWatchlists = JSON.parse(savedWatchlists);
        setWatchlists(parsedWatchlists);
      }
    } catch (error) {
      console.error('Error loading watchlists:', error);
    }
  };

  const deleteWatchlist = async (watchlistId) => {
    Alert.alert(
      'Delete Watchlist',
      'Are you sure you want to delete this watchlist?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: async () => {
            try {
              const updatedWatchlists = watchlists.filter(wl => wl.id !== watchlistId);
              setWatchlists(updatedWatchlists);
              await AsyncStorage.setItem('watchlists', JSON.stringify(updatedWatchlists));
              
            } catch (error) {
              console.error('Error deleting watchlist:', error);
            }
          },
        },
      ]
    );
  };

  const handleWatchlistPress = (watchlist) => {
    navigation.navigate('WatchlistDetail', { watchlist });
  };

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: theme.background,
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
    watchlistItem: {
      backgroundColor: theme.card,
      borderRadius: 8,
      padding: 16,
      marginHorizontal: 16,
      marginVertical: 6,
      borderWidth: 0.5,
      borderColor: theme.border,
      shadowColor: '#000000',
      shadowOffset: { width: 0, height: 1 },
      shadowOpacity: 0.1,
      shadowRadius: 2,
      elevation: 2,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
    },
    watchlistInfo: {
      flex: 1,
    },
    watchlistName: {
      fontSize: 20,
      fontWeight: '700',
      color: theme.text,
      marginBottom: 4,
    },
    stockCount: {
      fontSize: 14,
      color: theme.textSecondary,
    },
    chevron: {
      marginLeft: 12,
    },
    deleteButton: {
      padding: 8,
      marginRight: 8,
    },
  });

  const renderWatchlistItem = ({ item }) => (
    <TouchableOpacity
      style={styles.watchlistItem}
      onPress={() => handleWatchlistPress(item)}
    >
      <View style={styles.watchlistInfo}>
        <Text style={styles.watchlistName}>{item.name}</Text>
        <Text style={styles.stockCount}>
          {item.stocks.length} stocks
        </Text>
      </View>
      <TouchableOpacity
        style={styles.deleteButton}
        onPress={() => deleteWatchlist(item.id)}
      >
        <Ionicons
          name="trash-outline"
          size={20}
          color={theme.danger}
        />
      </TouchableOpacity>
      <Ionicons
        name="chevron-forward"
        size={20}
        color={theme.textSecondary}
        style={styles.chevron}
      />
    </TouchableOpacity>
  );

  if (watchlists.length === 0) {
    return (
      <SafeContainer>
        <View style={styles.emptyContainer}>
          <Ionicons
            name="bookmark-outline"
            size={64}
            color={theme.textSecondary}
            style={styles.emptyIcon}
          />
          <Text style={styles.emptyTitle}>No Watchlists Yet</Text>
          <Text style={styles.emptySubtitle}>
            Start building your watchlists by adding stocks from the Explore tab
          </Text>
        </View>
      </SafeContainer>
    );
  }

  return (
    <SafeContainer>
      <FlatList
        data={watchlists}
        renderItem={renderWatchlistItem}
        keyExtractor={(item) => item.id}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingVertical: 0, paddingTop: 4 }}
      />
    </SafeContainer>
  );
};
