import React, { useEffect, useState, useRef } from "react";
import { View, Text, StyleSheet, FlatList, TouchableOpacity, Alert } from "react-native";
import { useNavigation } from "@react-navigation/native";

export default function NotificationsPage() {
  const [history, setHistory] = useState([]);
  const ws = useRef(null);
  const navigation = useNavigation();

  const connectNotificationWS = () => {
    ws.current = new WebSocket("ws://192.168.1.113:8000/ws/notifications/");

    ws.current.onopen = () => console.log("✅ Connected to Notification WS");

    ws.current.onmessage = (event) => {
      try {
        const data = JSON.parse(event.data);
        console.log("📩 Incoming notification:", data);

        if (data.type === "daily_summary") {
          const newNotif = {
            title: data.title || "🌱 Soil Summary",
            message: data.message,
            summary: data.summary || {},
            date: data.date,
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
        console.error("❌ Parse error:", err);
      }
    };

    ws.current.onerror = (err) => console.error("WS error:", err.message);
    ws.current.onclose = () => {
      console.warn("🔌 WS disconnected — retrying in 5s...");
      setTimeout(connectNotificationWS, 5000);
    };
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
        keyExtractor={(_, index) => index.toString()}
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
