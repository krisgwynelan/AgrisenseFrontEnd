import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ActivityIndicator,
  ScrollView,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { useRoute, useNavigation } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import { GestureHandlerRootView, TouchableOpacity as GHTouchableOpacity } from 'react-native-gesture-handler';
import ChartWebView from '../../../components/ChartWebView';

const DailySummary = () => {
  const { selectedDate } = useRoute().params;
  const navigation = useNavigation();
  const [soilData, setSoilData] = useState(null);
  const [loading, setLoading] = useState(true);

  const mockSummaryDataByDate = {
    '2025-01-01': {
      temperature: 29.2,
      ph: 6.4,
      nitrogen: 36,
      phosphorus: 25,
      potassium: 190,
    },
    '2025-01-02': {
      temperature: 33.1,
      ph: 5.8,
      nitrogen: 18,
      phosphorus: 12,
      potassium: 270,
    },
    default: {
      temperature: 30,
      ph: 6.5,
      nitrogen: 30,
      phosphorus: 20,
      potassium: 200,
    },
  };

  const fetchData = () => {
    setLoading(true);
    setTimeout(() => {
      const data = mockSummaryDataByDate[selectedDate] || mockSummaryDataByDate.default;
      setSoilData(data);
      setLoading(false);

      // 🟢 Check if selected date is in the future before saving
      const today = new Date().toISOString().split('T')[0];
      if (selectedDate > today) {
        Alert.alert(
          "Future Date Selected",
          "You cannot store or view data for future dates.",
          [{ text: "OK" }]
        );
        return; // Stop execution
      }

      // ✅ Only store if date is today or in the past
      fetch('http://192.168.1.23:8000/api/store-daily-summary/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ date: selectedDate, ...data }),
      })
        .then(async (res) => {
          const result = await res.json();
          if (!res.ok) {
            console.warn('⚠️ Server Response:', result.error || result);
          } else {
            console.log('✅ Daily Summary:', result.message);
          }
        })
        .catch(err => console.error("Daily Summary Error", err));
    }, 1000);
  };

  useEffect(() => {
    fetchData();
  }, [selectedDate]);

  const generateSummary = (data) => {
    const maxValues = {
      temperature: 50,
      ph: 14,
      nitrogen: 100,
      phosphorus: 100,
      potassium: 300,
    };

    return [
      {
        label: 'Temperature',
        status: data.temperature < 18 || data.temperature > 30 ? 'Out of range' : 'Healthy',
        color: data.temperature < 18 || data.temperature > 30 ? '#F8D7DA' : '#D4EDDA',
        borderColor: data.temperature < 18 || data.temperature > 30 ? '#B00020' : '#4A6B3E',
        percentage: `${Math.round((data.temperature / maxValues.temperature) * 100)}%`,
      },
      {
        label: 'pH Level',
        status: data.ph < 6 || data.ph > 7.5 ? 'Imbalanced' : 'Balanced',
        color: data.ph < 6 || data.ph > 7.5 ? '#FFF3CD' : '#D4EDDA',
        borderColor: data.ph < 6 || data.ph > 7.5 ? '#E6B800' : '#4A6B3E',
        percentage: `${Math.round((data.ph / maxValues.ph) * 100)}%`,
      },
      {
        label: 'Nitrogen',
        status: data.nitrogen < 20 || data.nitrogen > 50 ? 'Needs adjustment' : 'Optimal',
        color: data.nitrogen < 20 || data.nitrogen > 50 ? '#F8D7DA' : '#D4EDDA',
        borderColor: data.nitrogen < 20 || data.nitrogen > 50 ? '#B00020' : '#4A6B3E',
        percentage: `${Math.round((data.nitrogen / maxValues.nitrogen) * 100)}%`,
      },
      {
        label: 'Phosphorus',
        status: data.phosphorus < 15 || data.phosphorus > 30 ? 'Imbalanced' : 'Balanced',
        color: data.phosphorus < 15 || data.phosphorus > 30 ? '#FFF3CD' : '#D4EDDA',
        borderColor: data.phosphorus < 15 || data.phosphorus > 30 ? '#E6B800' : '#4A6B3E',
        percentage: `${Math.round((data.phosphorus / maxValues.phosphorus) * 100)}%`,
      },
      {
        label: 'Potassium',
        status: data.potassium < 100 || data.potassium > 250 ? 'Out of range' : 'Optimal',
        color: data.potassium < 100 || data.potassium > 250 ? '#F8D7DA' : '#D4EDDA',
        borderColor: data.potassium < 100 || data.potassium > 250 ? '#B00020' : '#4A6B3E',
        percentage: `${Math.round((data.potassium / maxValues.potassium) * 100)}%`,
      },
    ];
  };

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <ScrollView contentContainerStyle={styles.container}>
        <View style={styles.header}>
          <TouchableOpacity
            onPress={() => navigation.goBack()}
            style={styles.backBtn}
            accessibilityLabel="Go back"
          >
            <Ionicons name="arrow-back" size={24} color="#4A6B3E" />
          </TouchableOpacity>
          <Text style={styles.dateTitle}>{selectedDate}</Text>
          <TouchableOpacity
            onPress={fetchData}
            style={styles.refreshBtn}
            accessibilityLabel="Refresh data"
          >
            <Ionicons name="refresh" size={20} color="#4A6B3E" />
          </TouchableOpacity>
        </View>

        {loading || !soilData ? (
          <View style={styles.loaderContainer}>
            <ActivityIndicator size="large" color="#4A6B3E" />
            <Text style={styles.loaderText}>Loading soil data...</Text>
          </View>
        ) : (
          <>
            <View style={styles.chartCard}>
              <ChartWebView sensorData={soilData} />
            </View>

            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Soil Health Summary</Text>
              <View style={styles.divider} />
            </View>

            {generateSummary(soilData).map((item, index) => (
              <GHTouchableOpacity
                key={index}
                style={[styles.summaryBox, { backgroundColor: item.color, borderColor: item.borderColor }]}
                activeOpacity={0.8}
                accessibilityLabel={`${item.label}: ${item.status}, ${item.percentage}`}
              >
                <View style={styles.summaryContent}>
                  <View>
                    <Text style={styles.summaryLabel}>{item.label}</Text>
                    <Text style={styles.summaryStatus}>{item.status}</Text>
                  </View>
                  <Text style={styles.percentage}>{item.percentage}</Text>
                </View>
              </GHTouchableOpacity>
            ))}
          </>
        )}
      </ScrollView>
    </GestureHandlerRootView>
  );
};

export default DailySummary;

const styles = StyleSheet.create({
  container: {
    paddingTop: 30,
    paddingHorizontal: 20,
    paddingBottom: 32,
    backgroundColor: '#F0F5F0',
    flexGrow: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#355E3B',
    borderRadius: 16,
    padding: 12,
    marginBottom: 24,
    elevation: 4,
    shadowColor: '#333',
    shadowOpacity: 0.1,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 2 },
  },
  backBtn: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 8,
    elevation: 2,
  },
  dateTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: '#fff',
    letterSpacing: 0.5,
  },
  refreshBtn: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 8,
    elevation: 2,
  },
  loaderContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 20,
    marginTop: 32,
    elevation: 4,
    shadowColor: '#333',
    shadowOpacity: 0.1,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 2 },
  },
  loaderText: {
    fontSize: 16,
    color: '#555',
    marginTop: 12,
    fontWeight: '500',
  },
  chartCard: {
    height: 260,
    backgroundColor: '#ffffff',
    borderRadius: 16,
    elevation: 5,
    marginBottom: 24,
    overflow: 'hidden',
    shadowColor: '#333',
    shadowOpacity: 0.15,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 3 },
  },
  sectionHeader: {
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#4A6B3E',
    letterSpacing: 0.5,
  },
  divider: {
    height: 2,
    backgroundColor: '#D4EDDA',
    marginTop: 8,
    borderRadius: 1,
  },
  summaryBox: {
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    elevation: 3,
    borderWidth: 2,
    shadowColor: '#333',
    shadowOpacity: 0.1,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
  },
  summaryContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  summaryLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    letterSpacing: 0.3,
  },
  summaryStatus: {
    fontSize: 14,
    color: '#555',
    marginTop: 4,
  },
  percentage: {
    fontSize: 16,
    fontWeight: '600',
    color: '#444',
    letterSpacing: 0.3,
  },
});
