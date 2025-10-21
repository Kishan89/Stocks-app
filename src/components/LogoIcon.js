import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../theme/ThemeContext';

export const LogoIcon = ({ size = 120 }) => {
  const { theme } = useTheme();

  const styles = StyleSheet.create({
    container: {
      width: size,
      height: size,
      borderRadius: size / 2,
      backgroundColor: theme.primary,
      justifyContent: 'center',
      alignItems: 'center',
      shadowColor: '#000000',
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.3,
      shadowRadius: 8,
      elevation: 8,
    },
    text: {
      fontSize: size * 0.3,
      fontWeight: '900',
      color: '#FFFFFF',
      letterSpacing: -2,
    },
  });

  return (
    <View style={styles.container}>
      <Text style={styles.text}>S</Text>
    </View>
  );
};
