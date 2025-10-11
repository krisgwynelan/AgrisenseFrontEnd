import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Alert,
} from "react-native";
import * as Notifications from "expo-notifications";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useNavigation } from "@react-navigation/native";

const NOTIF_SOCKET_URL = "ws://192.168.1.113:8000/ws/notifications/";

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: true,
    shouldSetBadge: false,
  }),
});

export default function NotificationsPage() {
  const [history, setHistory] = useState([]);
  const navigation = useNavigation();

  useEffect(() => {
    const loadHistory = async () => {
      const data = await AsyncStorage.getItem("notificationHistory");
      if (data) setHistory(JSON.parse(data));
    };
    loadHistory();

    // 🧩 WebSocket connection
    const socket = new WebSocket(NOTIF_SOCKET_URL);

    socket.onopen = () => {
      console.log("🌐 Notification WebSocket connected");
    };

    socket.onmessage = async (e) => {
      const msg = JSON.parse(e.data);
      console.log("📩 Notification Message:", msg);

      // ✅ Only process daily summary notifications
      if (msg.type === "daily_summary") {
        const title = msg.title || "🌙 Daily Soil Summary";
        const body = msg.message || "Here’s your daily soil update.";
        const selectedDate = msg.date || new Date().toISOString().split("T")[0]; // Default to today

        // 🔔 Show a local notification popup
        await Notifications.scheduleNotificationAsync({
          content: { title, body },
          trigger: null,
        });

        // 🧠 Save to history
        const log = {
          id: Date.now().toString(),
          title,
          body,
          time: new Date().toLocaleString(),
          date: selectedDate,
        };

        const newHistory = [log, ...history];
        setHistory(newHistory);
        await AsyncStorage.setItem(
          "notificationHistory",
          JSON.stringify(newHistory)
        );
      }
    };

    socket.onclose = () => {
      console.log("🔌 Notification WS disconnected");
    };

    return () => socket.close();
  }, [history]);

  // ✅ Function when clicking a notification item
  const handleNotificationPress = (item) => {
    if (item.title.includes("Daily Soil Summary")) {
      navigation.navigate("DailySummary", {
        selectedDate: item.date || new Date().toISOString().split("T")[0],
      });
    } else {
      Alert.alert(item.title, item.body);
    }
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={styles.backButton}
        onPress={() => navigation.goBack()}
      >
        <Text style={styles.backText}>← Back</Text>
      </TouchableOpacity>

      <Text style={styles.title}>🌱 Notifications</Text>
      <Text style={styles.subtitle}>Tap a daily summary to view details</Text>

      <FlatList
        data={history}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.logItem}
            onPress={() => handleNotificationPress(item)}
          >
            <Text style={styles.logTitle}>{item.title}</Text>
            <Text style={styles.logBody}>{item.body}</Text>
            <Text style={styles.logTime}>{item.time}</Text>
          </TouchableOpacity>
        )}
        ListEmptyComponent={
          <Text style={styles.empty}>No notifications yet</Text>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f4f9f4", padding: 20 },
  backButton: { alignSelf: "flex-start", marginBottom: 10, padding: 6 },
  backText: { fontSize: 16, color: "#2e7d32", fontWeight: "600" },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#2e7d32",
    textAlign: "center",
  },
  subtitle: { textAlign: "center", color: "#555", marginBottom: 10 },
  logItem: {
    backgroundColor: "#fff",
    padding: 12,
    borderRadius: 10,
    marginBottom: 10,
  },
  logTitle: { fontWeight: "bold", color: "#2e7d32", fontSize: 16 },
  logBody: { color: "#444", marginTop: 2 },
  logTime: { fontSize: 12, color: "#777", marginTop: 4 },
  empty: { textAlign: "center", color: "#777", marginTop: 30 },
});
