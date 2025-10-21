import React from 'react';
import { View, StyleSheet, Platform, StatusBar } from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme } from '../theme/ThemeContext';

export const SafeContainer = ({ children, style, edges = ['top', 'left', 'right'] }) => {
  const { theme } = useTheme();
  const insets = useSafeAreaInsets();

  const statusBarHeight = Platform.OS === 'android' ? StatusBar.currentHeight || 0 : 0;
  
  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: theme.background,
    },
    content: {
      flex: 1,
      paddingTop: edges.includes('top') ? (insets.top || statusBarHeight) : 0,
      paddingLeft: edges.includes('left') ? insets.left : 0,
      paddingRight: edges.includes('right') ? insets.right : 0,
      paddingBottom: edges.includes('bottom') ? insets.bottom : 0,
    },
  });

  return (
    <SafeAreaView style={[styles.container, style]} edges={[]}>
      <View style={styles.content}>
        {children}
      </View>
    </SafeAreaView>
  );
};
