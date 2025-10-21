import React from 'react';
import { View, Dimensions, StyleSheet } from 'react-native';
import { LineChart as RNLineChart } from 'react-native-chart-kit';
import { useTheme } from '../theme/ThemeContext';

const screenWidth = Dimensions.get('window').width;

export const LineChart = ({ data, labels }) => {
  const { theme } = useTheme();

  const chartConfig = {
    backgroundColor: theme.card,
    backgroundGradientFrom: theme.card,
    backgroundGradientTo: theme.card,
    decimalPlaces: 2,
    color: (opacity = 1) => `rgba(0, 208, 156, ${opacity})`,
    labelColor: (opacity = 1) => theme.text,
    style: {
      borderRadius: 16,
    },
    propsForDots: {
      r: '4',
      strokeWidth: '2',
      stroke: theme.primary,
    },
    propsForLabels: {
      fontSize: 10,
    },
    formatXLabel: (value) => {
      // For time labels like "2:30 PM", show full time
      if (value.includes('AM') || value.includes('PM')) {
        return value; // Show full time like "2:30 PM"
      }
      if (value.length > 6) {
        return value.substring(5);
      }
      return value;
    },
  };

  const formatLabels = (labels) => {
    const filteredLabels = labels.slice(-7);
    return filteredLabels.map((label, index) => {
      if (index % 2 === 0 || filteredLabels.length <= 4) {
        // For time labels like "2:30 PM", show full time
        if (label.includes('AM') || label.includes('PM')) {
          return label; // Show full time like "2:30 PM"
        }
        if (label.length > 10) {
          return label.substring(5, 10);
        }
        return label.length > 6 ? label.substring(5) : label;
      }
      return '';
    });
  };

  const chartData = {
    labels: formatLabels(labels),
    datasets: [
      {
        data: data.slice(-7),
        color: (opacity = 1) => `rgba(0, 208, 156, ${opacity})`,
        strokeWidth: 2,
      },
    ],
  };

  const styles = StyleSheet.create({
    container: {
      alignItems: 'center',
      marginVertical: 16,
    },
  });

  return (
    <View style={styles.container}>
      <RNLineChart
        data={chartData}
        width={screenWidth - 32}
        height={220}
        withHorizontalLabels={true}
        withVerticalLabels={true}
        fromZero={false}
        chartConfig={chartConfig}
        bezier
        style={{
          marginVertical: 8,
          borderRadius: 16,
        }}
      />
    </View>
  );
};
