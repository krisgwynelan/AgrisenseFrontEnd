import React, { useEffect, useRef, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Image,
  Modal,
} from 'react-native';
import { Calendar } from 'react-native-calendars';
import { useNavigation } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function SoilLog() {
  const navigation = useNavigation();
  const ws = useRef(null);
  const [latestData, setLatestData] = useState(null);
  const [availableDates, setAvailableDates] = useState({});
  const [modalVisible, setModalVisible] = useState(false);
  const [modalTitle, setModalTitle] = useState('');
  const [modalMessage, setModalMessage] = useState('');

  const today = new Date().toISOString().split('T')[0];

  // ✅ Load available dates from notifications (offline)
  useEffect(() => {
    const loadAvailableDates = async () => {
      try {
        const token = await AsyncStorage.getItem('userToken');
        if (!token) return;

        const payload = token.split('.')[1];
        const decoded = JSON.parse(
          atob(payload.replace(/-/g, '+').replace(/_/g, '/'))
        );
        const userId = decoded.user_id || decoded.id;

        const stored = await AsyncStorage.getItem(`notifications_${userId}`);
        if (!stored) return;

        const notifs = JSON.parse(stored);
        const marked = {};

        notifs.forEach((notif) => {
          if (notif.date) {
            const date = notif.date.split('T')[0];
            marked[date] = { marked: true, dotColor: '#4A6B3E' };
          }
        });

        setAvailableDates(marked);
        console.log('📅 Available dates loaded:', marked);
      } catch (error) {
        console.error('❌ Failed to load available dates:', error);
      }
    };

    loadAvailableDates();
  }, []);

  // ✅ Show modal alert
  const showModal = (title, message) => {
    setModalTitle(title);
    setModalMessage(message);
    setModalVisible(true);
  };

  // ✅ Handle tapping on a date
  const handleDayPress = async (day) => {
    const selected = day.dateString;

    if (selected > today) {
      showModal('Invalid Date', 'You can only view past or current data.');
      return;
    }

    if (!availableDates[selected]) {
      showModal(
        'No Data Available',
        'No summary found for this date. Please check another date.'
      );
      return;
    }

    try {
      const token = await AsyncStorage.getItem('userToken');
      if (!token) throw new Error('Missing token. Please log in again.');

      // 🔄 Fetch data from backend for that date
      const response = await fetch(
        `http://192.168.1.23:8000/api/soil-summary/?date=${selected}`,
        {
          method: 'GET',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (!response.ok) {
        console.error('Fetch error for summaries');
        showModal('Error', 'Failed to fetch summary data from the server.');
        return;
      }

      const result = await response.json();
      if (result.data && result.data.length > 0) {
        const summaryToSave = result.data[result.data.length - 1];

        // 💾 Save the fetched summary to backend
        const saveResponse = await fetch(
          `http://192.168.1.23:8000/api/store-daily-summary/`,
          {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              Authorization: `Bearer ${token}`,
            },
            body: JSON.stringify({
              date: selected,
              temperature: summaryToSave.temperature,
              ph: summaryToSave.ph,
              nitrogen: summaryToSave.nitrogen,
              phosphorus: summaryToSave.phosphorus,
              potassium: summaryToSave.potassium,
            }),
          }
        );

        if (!saveResponse.ok) {
          console.error('Save Error:', await saveResponse.text());
        } else {
          console.log('✅ Summary saved for', selected);
        }
      }
    } catch (err) {
      console.error(err);
      showModal('Error', err.message);
      return;
    }

    // ✅ Navigate to summary page
    navigation.navigate('DailySummary', { selectedDate: selected });
  };

  // ✅ WebSocket setup
  useEffect(() => {
    const connectWebSocket = async () => {
      try {
        const token = await AsyncStorage.getItem('userToken');
        if (!token) return console.warn('⚠️ No token found.');

        ws.current = new WebSocket(`ws://192.168.1.23:8000/ws/soil/?token=${token}`);

        ws.current.onopen = () => console.log('✅ SoilLog WebSocket connected');
        ws.current.onmessage = (event) => {
          try {
            const message = JSON.parse(event.data);
            if (message.type === 'soil_update') setLatestData(message.data);
          } catch (error) {
            console.error('WebSocket parse error:', error);
          }
        };
        ws.current.onerror = (error) => console.error('❌ WebSocket error:', error.message);
        ws.current.onclose = () => console.log('⚠️ SoilLog WebSocket closed');
      } catch (err) {
        console.error('Error initializing WebSocket:', err);
      }
    };

    connectWebSocket();
    return () => ws.current?.close();
  }, []);

  return (
    <ScrollView style={styles.container}>
      {/* Header */}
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
          markedDates={{
            ...availableDates,
            [today]: {
              selected: true,
              selectedColor: availableDates[today] ? '#4A6B3E' : '#ccc',
              marked: !!availableDates[today],
            },
          }}
          maxDate={today}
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

      {/* Real-Time Data */}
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
          Tap on dates with a green dot to view the daily summary and chart.
        </Text>
      </View>

      {/* Modal */}
      <Modal transparent visible={modalVisible} animationType="fade">
        <View style={styles.modalOverlay}>
          <View style={styles.modalBox}>
            <Ionicons name="alert-circle-outline" size={40} color="#4A6B3E" />
            <Text style={styles.modalTitle}>{modalTitle}</Text>
            <Text style={styles.modalMessage}>{modalMessage}</Text>
            <TouchableOpacity
              style={styles.modalButton}
              onPress={() => setModalVisible(false)}
            >
              <Text style={styles.modalButtonText}>Okay</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </ScrollView>
  );
}

// ✅ Styles
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#E6F9D5' },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingTop: 30,
    paddingBottom: 20,
    justifyContent: 'space-between',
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
  headerText: { fontSize: 18, fontWeight: '700', color: '#4A6B3E' },
  logo: { width: 32, height: 32 },
  calendarCard: {
    marginHorizontal: 20,
    borderRadius: 12,
    backgroundColor: '#ffffff',
    elevation: 10,
    padding: 5,
    marginBottom: 20,
  },
  previewCard: {
    marginHorizontal: 20,
    backgroundColor: '#ffffff',
    borderRadius: 10,
    padding: 16,
    elevation: 10,
    marginBottom: 20,
  },
  previewTitle: { fontSize: 16, fontWeight: '600', marginBottom: 8, color: '#4A6B3E' },
  previewText: { fontSize: 14, color: '#333', marginBottom: 5 },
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
  legendText: { marginLeft: 10, color: '#4A6B3E', fontSize: 14, flex: 1 },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.35)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalBox: {
    width: '80%',
    backgroundColor: '#fff',
    borderRadius: 16,
    alignItems: 'center',
    paddingVertical: 25,
    paddingHorizontal: 20,
    elevation: 10,
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#4A6B3E',
    marginTop: 10,
    textAlign: 'center',
  },
  modalMessage: {
    fontSize: 14,
    color: '#333',
    marginVertical: 10,
    textAlign: 'center',
  },
  modalButton: {
    backgroundColor: '#4A6B3E',
    borderRadius: 8,
    paddingHorizontal: 25,
    paddingVertical: 8,
    marginTop: 10,
  },
  modalButtonText: { color: '#fff', fontWeight: '600', fontSize: 14 },
});
