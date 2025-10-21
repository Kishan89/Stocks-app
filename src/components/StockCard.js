import { Ionicons } from '@expo/vector-icons';
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useTheme } from '../theme/ThemeContext';

export const StockCard = ({ stock, onPress }) => {
  const { theme } = useTheme();
  
  const isPositive = parseFloat(stock.change_percentage?.replace('%', '') || '0') >= 0;
  
  const getCompanyLogo = (ticker) => {
    const logoMap = {
      'AAPL': 'https://logo.clearbit.com/apple.com',
      'MSFT': 'https://logo.clearbit.com/microsoft.com',
      'GOOGL': 'https://logo.clearbit.com/google.com',
      'TSLA': 'https://logo.clearbit.com/tesla.com',
      'AMZN': 'https://logo.clearbit.com/amazon.com',
      'META': 'https://logo.clearbit.com/meta.com',
      'NVDA': 'https://logo.clearbit.com/nvidia.com',
    };
    return logoMap[ticker] || null;
  };
  
  const styles = StyleSheet.create({
    card: {
      backgroundColor: theme.card,
      borderRadius: 12,
      padding: 16,
      marginBottom: 8,
      borderWidth: 1,
      borderColor: theme.border,
      shadowColor: '#000000',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.1,
      shadowRadius: 4,
      elevation: 3,
      minHeight: 150,
      justifyContent: 'space-between',
    },
    topSection: {
      flexDirection: 'row',
      alignItems: 'flex-start',
      marginBottom: 20,
    },
    iconContainer: {
      width: 40,
      height: 40,
      borderRadius: 8,
      backgroundColor: theme.surface,
      alignItems: 'center',
      justifyContent: 'center',
      marginRight: 12,
      borderWidth: 1,
      borderColor: theme.border,
    },
    companyLogo: {
      width: 28,
      height: 28,
      borderRadius: 6,
    },
    fallbackIcon: {
      width: 28,
      height: 28,
      borderRadius: 6,
      backgroundColor: isPositive ? '#16A34A' : '#DC2626',
      alignItems: 'center',
      justifyContent: 'center',
    },
    textContainer: {
      flex: 1,
    },
    ticker: {
      fontSize: 16,
      fontWeight: '600',
      color: theme.text,
      marginBottom: 4,
    },
    bottomSection: {
      alignItems: 'flex-start',
    },
    price: {
      fontSize: 18,
      fontWeight: '700',
      color: theme.text,
      marginBottom: 4,
    },
    changeText: {
      fontSize: 14,
      fontWeight: '600',
      color: isPositive ? '#16A34A' : '#DC2626',
    },
  });

  const logoUrl = getCompanyLogo(stock.ticker);

  return (
    <TouchableOpacity style={styles.card} onPress={() => onPress(stock)}>
      <View style={styles.topSection}>
        <View style={styles.iconContainer}>
          {logoUrl ? (
            <Image 
              source={{ uri: logoUrl }} 
              style={styles.companyLogo}
              onError={() => console.log(`Failed to load logo for ${stock.ticker}`)}
            />
          ) : (
            <View style={styles.fallbackIcon}>
              <Ionicons 
                name={isPositive ? "trending-up" : "trending-down"} 
                size={14} 
                color="white" 
              />
            </View>
          )}
        </View>
        <View style={styles.textContainer}>
          <Text style={styles.ticker}>{stock.ticker}</Text>
        </View>
      </View>
      
      <View style={styles.bottomSection}>
        <Text style={styles.price}>${stock.price}</Text>
        <Text style={styles.changeText}>
          {isPositive ? '+' : ''}{stock.change_percentage}
        </Text>
      </View>
    </TouchableOpacity>
  );
};
