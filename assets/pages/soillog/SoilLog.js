import React, { useEffect, useRef, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Image,
} from 'react-native';
import { Calendar } from 'react-native-calendars';
import { useNavigation } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';

export default function SoilLog() {
  const navigation = useNavigation();
  const ws = useRef(null);
  const [latestData, setLatestData] = useState(null);
  const today = new Date().toISOString().split('T')[0]; // ✅ get today's date

  const handleDayPress = (day) => {
    if (day.dateString > today) {
      // ✅ prevent selecting future dates
      alert('You can only view present or past dates.');
      return;
    }
    navigation.navigate('DailySummary', { selectedDate: day.dateString });
  };

  useEffect(() => {
    ws.current = new WebSocket('ws://10.187.45.51:8000/ws/soil/');

    ws.current.onopen = () => console.log('SoilLog WebSocket connected');

    ws.current.onmessage = (event) => {
      try {
        const message = JSON.parse(event.data);
        if (message.type === 'send_sensor_data') {
          setLatestData(message.data);
        }
      } catch (error) {
        console.error('WebSocket parse error:', error);
      }
    };

    ws.current.onerror = (error) => {
      console.error('WebSocket error:', error.message);
    };

    ws.current.onclose = () => {
      console.log('SoilLog WebSocket closed');
    };

    return () => {
      ws.current?.close();
    };
  }, []);

  return (
    <ScrollView style={styles.container}>
      {/* Header (CropGuide style) */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={20} color="#fff" />
        </TouchableOpacity>
        <Text style={styles.headerText}>Soil Log Calendar</Text>
        <Image
          source={require('../../images/logo.png')}
          style={styles.logo}
          resizeMode="contain"
        />
      </View>

      {/* Calendar */}
      <View style={styles.calendarCard}>
        <Calendar
          onDayPress={handleDayPress}
          maxDate={today} // ✅ disable future dates on calendar
          theme={{
            selectedDayBackgroundColor: '#4A6B3E',
            selectedDayTextColor: '#fff',
            todayTextColor: '#4A6B3E',
            arrowColor: '#4A6B3E',
            textSectionTitleColor: '#4A6B3E',
            textMonthFontWeight: 'bold',
            textMonthFontSize: 18,
          }}
          style={styles.calendar}
        />
      </View>

      {/* Real-Time Data Preview */}
      {latestData && (
        <View style={styles.previewCard}>
          <Text style={styles.previewTitle}>Latest Real-Time Data</Text>
          <Text style={styles.previewText}>Temp: {latestData.temperature}°C</Text>
          <Text style={styles.previewText}>pH: {latestData.ph}</Text>
          <Text style={styles.previewText}>
            N: {latestData.nitrogen} | P: {latestData.phosphorus} | K: {latestData.potassium}
          </Text>
        </View>
      )}

      {/* Info Box */}
      <View style={styles.legendContainer}>
        <Ionicons name="information-circle-outline" size={20} color="#4A6B3E" />
        <Text style={styles.legendText}>
          Tap on any date to view the complete summary and chart for that day.
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#E6F9D5',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingTop: 30,
    paddingBottom: 20,
    justifyContent: 'space-between',
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
    marginBottom: 15,
  },
  backButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#4A6B3E',
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerText: {
    fontSize: 18,
    fontWeight: '700',
    color: '#4A6B3E',
  },
  logo: {
    width: 32,
    height: 32,
  },
  calendarCard: {
    marginHorizontal: 20,
    borderRadius: 12,
    backgroundColor: '#ffffff',
    elevation: 10,
    padding: 5,
    marginTop: 2,
    marginBottom: 20,
  },
  calendar: {
    borderRadius: 12,
  },
  previewCard: {
    marginHorizontal: 20,
    backgroundColor: '#ffffff',
    borderRadius: 10,
    padding: 16,
    elevation: 10,
    marginTop: 5,
    marginBottom: 20,
  },
  previewTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 8,
    color: '#4A6B3E',
  },
  previewText: {
    fontSize: 14,
    color: '#333',
    marginBottom: 5,
  },
  legendContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: 20,
    marginTop: 10,
    marginBottom: 40,
    padding: 12,
    backgroundColor: '#E8F5E9',
    borderRadius: 10,
  },
  legendText: {
    marginLeft: 10,
    color: '#4A6B3E',
    fontSize: 14,
    flex: 1,
    flexWrap: 'wrap',
  },
});
