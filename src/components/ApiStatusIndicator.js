import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { quickHealthCheck, testAllAPIs } from '../utils/apiTester';
import { shouldUseMockData } from '../utils/mockMode';

const ApiStatusIndicator = ({ showDetails = false }) => {
  const [apiStatus, setApiStatus] = useState({
    healthy: null,
    loading: false,
    lastChecked: null,
    mockMode: shouldUseMockData()
  });
  
  const [testResults, setTestResults] = useState(null);

  const checkApiHealth = async () => {
    setApiStatus(prev => ({ ...prev, loading: true }));
    
    try {
      const result = await quickHealthCheck();
      setApiStatus({
        healthy: result.healthy,
        loading: false,
        lastChecked: new Date().toLocaleTimeString(),
        mockMode: shouldUseMockData(),
        error: result.error
      });
    } catch (error) {
      setApiStatus({
        healthy: false,
        loading: false,
        lastChecked: new Date().toLocaleTimeString(),
        mockMode: shouldUseMockData(),
        error: error.message
      });
    }
  };

  const runFullApiTest = async () => {
    setApiStatus(prev => ({ ...prev, loading: true }));
    
    try {
      const results = await testAllAPIs();
      setTestResults(results);
      setApiStatus(prev => ({
        ...prev,
        loading: false,
        lastChecked: new Date().toLocaleTimeString()
      }));
    } catch (error) {
      setApiStatus(prev => ({
        ...prev,
        loading: false,
        error: error.message
      }));
    }
  };

  useEffect(() => {
    checkApiHealth();
  }, []);

  const getStatusColor = () => {
    if (apiStatus.loading) return '#FFA500';
    if (apiStatus.mockMode) return '#9333EA';
    if (apiStatus.healthy === true) return '#10B981';
    if (apiStatus.healthy === false) return '#EF4444';
    return '#6B7280';
  };

  const getStatusText = () => {
    if (apiStatus.loading) return 'Checking...';
    if (apiStatus.mockMode) return 'Mock Mode';
    if (apiStatus.healthy === true) return 'API Online';
    if (apiStatus.healthy === false) return 'API Offline';
    return 'Unknown';
  };

  return (
    <View style={styles.container}>
      <View style={styles.statusRow}>
        <View style={[styles.statusDot, { backgroundColor: getStatusColor() }]} />
        <Text style={styles.statusText}>{getStatusText()}</Text>
        {apiStatus.lastChecked && (
          <Text style={styles.timeText}>
            Last checked: {apiStatus.lastChecked}
          </Text>
        )}
      </View>

      {showDetails && (
        <View style={styles.detailsContainer}>
          <TouchableOpacity 
            style={styles.button} 
            onPress={checkApiHealth}
            disabled={apiStatus.loading}
          >
            <Text style={styles.buttonText}>Quick Check</Text>
          </TouchableOpacity>
          
          <TouchableOpacity 
            style={styles.button} 
            onPress={runFullApiTest}
            disabled={apiStatus.loading}
          >
            <Text style={styles.buttonText}>Full Test</Text>
          </TouchableOpacity>
        </View>
      )}

      {apiStatus.error && (
        <View style={styles.errorContainer}>
          <Text style={styles.errorText}>Error: {apiStatus.error}</Text>
        </View>
      )}

      {testResults && showDetails && (
        <View style={styles.resultsContainer}>
          <Text style={styles.resultsTitle}>Test Results:</Text>
          <Text style={styles.resultsText}>
            ✅ Success: {Object.values(testResults).filter(r => r?.success).length}/6
          </Text>
          <Text style={styles.resultsText}>
            ❌ Failed: {testResults.errors?.length || 0}/6
          </Text>
          {testResults.errors?.length > 0 && (
            <View style={styles.errorsContainer}>
              {testResults.errors.map((error, index) => (
                <Text key={index} style={styles.errorItem}>
                  • {error.api}: {error.error}
                </Text>
              ))}
            </View>
          )}
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#F3F4F6',
    padding: 12,
    borderRadius: 8,
    margin: 8,
  },
  statusRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  statusDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    marginRight: 8,
  },
  statusText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#374151',
    marginRight: 8,
  },
  timeText: {
    fontSize: 12,
    color: '#6B7280',
  },
  detailsContainer: {
    flexDirection: 'row',
    gap: 8,
    marginTop: 8,
  },
  button: {
    backgroundColor: '#3B82F6',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 4,
  },
  buttonText: {
    color: 'white',
    fontSize: 12,
    fontWeight: '500',
  },
  errorContainer: {
    backgroundColor: '#FEE2E2',
    padding: 8,
    borderRadius: 4,
    marginTop: 8,
  },
  errorText: {
    color: '#DC2626',
    fontSize: 12,
  },
  resultsContainer: {
    backgroundColor: '#F0F9FF',
    padding: 8,
    borderRadius: 4,
    marginTop: 8,
  },
  resultsTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1E40AF',
    marginBottom: 4,
  },
  resultsText: {
    fontSize: 12,
    color: '#1E40AF',
    marginBottom: 2,
  },
  errorsContainer: {
    marginTop: 4,
  },
  errorItem: {
    fontSize: 11,
    color: '#DC2626',
    marginBottom: 1,
  },
});

export default ApiStatusIndicator;
