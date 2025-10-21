import React from 'react';
import { TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../theme/ThemeContext';

export const ThemeToggle = () => {
  const { theme, isDark, toggleTheme } = useTheme();

  return (
    <TouchableOpacity
      onPress={toggleTheme}
      style={{
        padding: 8,
        marginRight: 8,
      }}
    >
      <Ionicons
        name={isDark ? 'sunny' : 'moon'}
        size={24}
        color={theme.text}
      />
    </TouchableOpacity>
  );
};
