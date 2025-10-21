import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  Modal,
  TouchableOpacity,
  TextInput,
  FlatList,
  StyleSheet,
  Alert,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useTheme } from '../theme/ThemeContext';

export const WatchlistModal = ({ visible, onClose, stock }) => {
  const { theme } = useTheme();
  const [watchlists, setWatchlists] = useState([]);
  const [newWatchlistName, setNewWatchlistName] = useState('');
  const [selectedWatchlists, setSelectedWatchlists] = useState([]);

  useEffect(() => {
    if (visible) {
      loadWatchlists();
    }
  }, [visible]);

  const loadWatchlists = async () => {
    try {
      const savedWatchlists = await AsyncStorage.getItem('watchlists');
      let parsedWatchlists = [];
      
      if (savedWatchlists) {
        parsedWatchlists = JSON.parse(savedWatchlists);
      }
      // No default watchlists - users create their own
      
      setWatchlists(parsedWatchlists);
      
      // Check which watchlists already contain this stock
      const stockInWatchlists = parsedWatchlists
        .filter(wl => wl.stocks.some(s => s.ticker === stock?.ticker))
        .map(wl => wl.id);
      setSelectedWatchlists(stockInWatchlists);
    } catch (error) {
      console.error('Error loading watchlists:', error);
    }
  };

  const createNewWatchlist = async () => {
    if (!newWatchlistName.trim()) {
      Alert.alert('Error', 'Please enter a watchlist name');
      return;
    }

    const newWatchlist = {
      id: Date.now().toString(),
      name: newWatchlistName.trim(),
      stocks: [],
      createdAt: new Date().toISOString(),
    };

    const updatedWatchlists = [...watchlists, newWatchlist];
    setWatchlists(updatedWatchlists);
    setNewWatchlistName('');

    try {
      await AsyncStorage.setItem('watchlists', JSON.stringify(updatedWatchlists));
    } catch (error) {
      console.error('Error saving new watchlist:', error);
    }
  };

  const toggleWatchlistSelection = (watchlistId) => {
    setSelectedWatchlists(prev => 
      prev.includes(watchlistId)
        ? prev.filter(id => id !== watchlistId)
        : [...prev, watchlistId]
    );
  };

  const saveToWatchlists = async () => {
    try {
      const updatedWatchlists = watchlists.map(watchlist => {
        const isSelected = selectedWatchlists.includes(watchlist.id);
        const hasStock = watchlist.stocks.some(s => s.ticker === stock.ticker);

        if (isSelected && !hasStock) {
          return {
            ...watchlist,
            stocks: [...watchlist.stocks, stock],
          };
        } else if (!isSelected && hasStock) {
          return {
            ...watchlist,
            stocks: watchlist.stocks.filter(s => s.ticker !== stock.ticker),
          };
        }
        return watchlist;
      });

      await AsyncStorage.setItem('watchlists', JSON.stringify(updatedWatchlists));
      Alert.alert('Success', 'Watchlists updated successfully');
      onClose();
    } catch (error) {
      console.error('Error saving to watchlists:', error);
      Alert.alert('Error', 'Failed to update watchlists');
    }
  };

  const styles = StyleSheet.create({
    overlay: {
      flex: 1,
      backgroundColor: 'rgba(0, 0, 0, 0.5)',
      justifyContent: 'flex-end',
    },
    modal: {
      backgroundColor: theme.card,
      borderTopLeftRadius: 20,
      borderTopRightRadius: 20,
      padding: 24,
      minHeight: 350,
      maxHeight: '80%',
      shadowColor: '#000',
      shadowOffset: {
        width: 0,
        height: -2,
      },
      shadowOpacity: 0.25,
      shadowRadius: 3.84,
      elevation: 5,
    },
    title: {
      fontSize: 20,
      fontWeight: '600',
      color: theme.text,
      marginBottom: 24,
      textAlign: 'center',
    },
    watchlistItem: {
      flexDirection: 'row',
      alignItems: 'center',
      paddingVertical: 16,
      paddingHorizontal: 16,
      backgroundColor: theme.searchBackground,
      borderRadius: 12,
      marginBottom: 8,
      borderWidth: 1,
      borderColor: theme.border,
    },
    checkbox: {
      width: 20,
      height: 20,
      borderRadius: 4,
      borderWidth: 2,
      borderColor: theme.textSecondary,
      marginRight: 12,
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: 'transparent',
    },
    checkedBox: {
      backgroundColor: theme.primary,
      borderColor: theme.primary,
    },
    checkmark: {
      color: 'white',
      fontSize: 12,
      fontWeight: 'bold',
    },
    watchlistName: {
      fontSize: 16,
      color: theme.text,
      flex: 1,
      fontWeight: '500',
    },
    newWatchlistContainer: {
      marginTop: 20,
    },
    newWatchlistLabel: {
      fontSize: 16,
      fontWeight: '500',
      color: theme.text,
      marginBottom: 12,
    },
    inputContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      marginBottom: 16,
    },
    input: {
      flex: 1,
      borderWidth: 1,
      borderColor: theme.border,
      borderRadius: 12,
      paddingHorizontal: 16,
      paddingVertical: 12,
      fontSize: 16,
      color: theme.text,
      backgroundColor: theme.searchBackground,
      marginRight: 12,
    },
    addButton: {
      backgroundColor: theme.primary,
      paddingHorizontal: 20,
      paddingVertical: 12,
      borderRadius: 12,
      alignItems: 'center',
      justifyContent: 'center',
    },
    addButtonText: {
      color: 'white',
      fontSize: 16,
      fontWeight: '600',
    },
    buttonContainer: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      marginTop: 24,
      paddingTop: 20,
      borderTopWidth: 1,
      borderTopColor: theme.border,
    },
    button: {
      flex: 1,
      padding: 16,
      borderRadius: 12,
      alignItems: 'center',
      marginHorizontal: 6,
    },
    primaryButton: {
      backgroundColor: theme.primary,
    },
    secondaryButton: {
      backgroundColor: 'transparent',
      borderWidth: 1,
      borderColor: theme.border,
    },
    buttonText: {
      color: 'white',
      fontSize: 16,
      fontWeight: '600',
    },
    cancelButtonText: {
      color: theme.text,
      fontSize: 16,
      fontWeight: '600',
    },
    handle: {
      width: 40,
      height: 4,
      backgroundColor: theme.textSecondary,
      borderRadius: 2,
      alignSelf: 'center',
      marginBottom: 20,
    },
  });

  const renderWatchlistItem = ({ item }) => (
    <TouchableOpacity
      style={styles.watchlistItem}
      onPress={() => toggleWatchlistSelection(item.id)}
    >
      <View style={[
        styles.checkbox,
        selectedWatchlists.includes(item.id) && styles.checkedBox
      ]}>
        {selectedWatchlists.includes(item.id) && (
          <Text style={styles.checkmark}>✓</Text>
        )}
      </View>
      <Text style={styles.watchlistName}>{item.name}</Text>
    </TouchableOpacity>
  );

  return (
    <Modal visible={visible} transparent animationType="slide">
      <TouchableOpacity style={styles.overlay} activeOpacity={1} onPress={onClose}>
        <TouchableOpacity style={styles.modal} activeOpacity={1} onPress={() => {}}>
          <View style={styles.handle} />
          <Text style={styles.title}>Add to Watchlist</Text>
          
          <FlatList
            data={watchlists}
            renderItem={renderWatchlistItem}
            keyExtractor={(item) => item.id}
            style={{ maxHeight: 200 }}
            showsVerticalScrollIndicator={false}
          />

          <View style={styles.newWatchlistContainer}>
            <Text style={styles.newWatchlistLabel}>New Watchlist Name</Text>
            <View style={styles.inputContainer}>
              <TextInput
                style={styles.input}
                placeholder="Enter watchlist name"
                placeholderTextColor={theme.textSecondary}
                value={newWatchlistName}
                onChangeText={setNewWatchlistName}
              />
              <TouchableOpacity style={styles.addButton} onPress={createNewWatchlist}>
                <Text style={styles.addButtonText}>Add</Text>
              </TouchableOpacity>
            </View>
          </View>

          <View style={styles.buttonContainer}>
            <TouchableOpacity
              style={[styles.button, styles.secondaryButton]}
              onPress={onClose}
            >
              <Text style={styles.cancelButtonText}>Cancel</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.button, styles.primaryButton]}
              onPress={saveToWatchlists}
            >
              <Text style={styles.buttonText}>Save</Text>
            </TouchableOpacity>
          </View>
        </TouchableOpacity>
      </TouchableOpacity>
    </Modal>
  );
};
