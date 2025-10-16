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

  const handleDayPress = (day) => {
    navigation.navigate('DailySummary', { selectedDate: day.dateString });
  };

  useEffect(() => {
    ws.current = new WebSocket('ws://192.168.1.113:8000/ws/soil/');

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
    paddingTop: 30, // Increased top padding for header
    paddingBottom: 20, // Added bottom padding for header
    justifyContent: 'space-between',
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
    marginBottom: 15, // Increased bottom margin for more space after header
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
    padding: 5, // Slightly increased padding for better internal spacing
    marginTop: 2, // Added top margin for spacing from header
    marginBottom: 20, // Increased bottom margin for more space after calendar
  },
  calendar: {
    borderRadius: 12,
  },
  previewCard: {
    marginHorizontal: 20,
    backgroundColor: '#ffffff',
    borderRadius: 10,
    padding: 16, // Slightly increased padding for better internal spacing
    elevation: 10,
    marginTop: 5, // Added top margin for spacing from calendar
    marginBottom: 20, // Increased bottom margin for more space after preview
  },
  previewTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 8, // Increased bottom margin for title spacing
    color: '#4A6B3E',
  },
  previewText: {
    fontSize: 14,
    color: '#333',
    marginBottom: 5, // Increased bottom margin for text spacing
  },
  legendContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: 20,
    marginTop: 10, // Added top margin for spacing from preview
    marginBottom: 40, // Increased bottom margin for more space at the bottom
    padding: 12, // Slightly increased padding for better internal spacing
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