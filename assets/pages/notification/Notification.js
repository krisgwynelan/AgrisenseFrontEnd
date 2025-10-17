// Notifications.js
import React, { useEffect, useState, useRef } from "react";
import { View, Text, StyleSheet, FlatList, TouchableOpacity, Alert } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useNavigation } from "@react-navigation/native";

export default function NotificationsPage() {
  const [history, setHistory] = useState([]);
  const ws = useRef(null);
  const navigation = useNavigation();

  const connectNotificationWS = async () => {
    try {
      const token = await AsyncStorage.getItem("userToken");

      if (!token) {
        console.warn("⚠️ No access token found. Redirecting to login...");
        Alert.alert("Session Expired", "Please log in again.");
        navigation.replace("Login");
        return;
      }

      const wsUrl = `ws://10.187.45.51:8000/ws/notifications/?token=${token}`;

      console.log("🔌 Connecting to:", wsUrl);

      ws.current = new WebSocket(wsUrl);

      ws.current.onopen = () => console.log("✅ Notification WS connected");
      ws.current.onerror = (e) => console.error("❌ Notification WS error:", e.message);

      ws.current.onmessage = (event) => {
        try {
          const data = JSON.parse(event.data);
          console.log("📩 Notification received:", data);

          if (data.type === "daily_summary") {
            const newNotif = {
              title: data.title || "🌱 Soil Summary",
              message: data.message || "New summary received",
              summary: data.summary || {},
              date: data.date || new Date().toLocaleDateString(),
              time: new Date().toLocaleTimeString(),
            };

            setHistory((prev) => [newNotif, ...prev]);

            Alert.alert("🌙 Daily Soil Summary", newNotif.message, [
              {
                text: "View Summary",
                onPress: () =>
                  navigation.navigate("DailySummary", {
                    date: newNotif.date,
                    summary: newNotif.summary,
                  }),
              },
              { text: "Close", style: "cancel" },
            ]);
          }
        } catch (err) {
          console.error("❌ JSON parse error:", err);
        }
      };

      ws.current.onclose = () => {
        console.warn("🔌 WS disconnected — reconnecting in 5s...");
        setTimeout(connectNotificationWS, 5000);
      };
    } catch (err) {
      console.error("❌ Failed to connect WS:", err);
    }
  };

  useEffect(() => {
    connectNotificationWS();
    return () => ws.current?.close();
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Notifications</Text>
      <FlatList
        data={history}
        keyExtractor={(_, i) => i.toString()}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.notificationBox}
            onPress={() =>
              navigation.navigate("DailySummary", { date: item.date, summary: item.summary })
            }
          >
            <Text style={styles.notificationTitle}>{item.title}</Text>
            <Text style={styles.notificationMessage}>{item.message}</Text>
            <Text style={styles.notificationTime}>{item.time}</Text>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#E3FFCE", padding: 16 },
  title: { fontSize: 24, fontWeight: "bold", color: "#4A6B4A", marginBottom: 10 },
  notificationBox: { backgroundColor: "#fff", borderRadius: 12, padding: 12, marginBottom: 10 },
  notificationTitle: { fontWeight: "700", color: "#4A6B4A", fontSize: 16 },
  notificationMessage: { color: "#555", marginTop: 4 },
  notificationTime: { color: "#999", fontSize: 12, marginTop: 6 },
});