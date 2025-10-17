import React, { useEffect, useState, useRef } from "react";
import { View, Text, StyleSheet, FlatList, TouchableOpacity, Animated, Pressable } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useNavigation } from "@react-navigation/native";

export default function NotificationsPage() {
  const [history, setHistory] = useState([]);
  const [banner, setBanner] = useState(null); // Current banner
  const ws = useRef(null);
  const navigation = useNavigation();

  const slideAnim = useRef(new Animated.Value(-100)).current; // Banner hidden initially

  const showBanner = (notif) => {
    setBanner(notif);

    Animated.timing(slideAnim, {
      toValue: 10, // visible position
      duration: 300,
      useNativeDriver: true,
    }).start();

    // Auto-hide after 5 seconds
    setTimeout(() => {
      Animated.timing(slideAnim, {
        toValue: -100,
        duration: 300,
        useNativeDriver: true,
      }).start(() => setBanner(null));
    }, 5000);
  };

  const connectNotificationWS = async () => {
    try {
      const token = await AsyncStorage.getItem("userToken");
      const wsUrl = token
        ? `ws://10.187.45.51:8000/ws/notifications/?token=${token}`
        : `ws://10.187.45.51:8000/ws/notifications/`;

      ws.current = new WebSocket(wsUrl);

      ws.current.onopen = () => console.log("✅ Notification WS connected");

      ws.current.onerror = (e) => console.error("❌ Notification WS error:", e.message);

      ws.current.onmessage = (event) => {
        try {
          const data = JSON.parse(event.data);

          if (data.type === "daily_summary") {
            const newNotif = {
              title: data.title || "🌱 Daily Summary",
              message: data.message || "New summary received",
              summary: data.summary || {},
              date: data.date || new Date().toLocaleDateString(),
              time: new Date().toLocaleTimeString(),
            };

            setHistory((prev) => [newNotif, ...prev]);
            showBanner(newNotif); // Show banner
          }
        } catch (err) {
          console.error("❌ JSON parse error:", err);
        }
      };

      ws.current.onclose = () => setTimeout(connectNotificationWS, 5000);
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

      {/* Notification Banner */}
      {banner && (
        <Animated.View
          style={[styles.banner, { transform: [{ translateY: slideAnim }] }]}
        >
          <Pressable
            onPress={() =>
              navigation.navigate("DailySummary", { date: banner.date, summary: banner.summary })
            }
          >
            <Text style={styles.bannerTitle}>{banner.title}</Text>
            <Text style={styles.bannerMessage}>{banner.message}</Text>
          </Pressable>
        </Animated.View>
      )}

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

  // Banner styles
  banner: {
    position: "absolute",
    top: 0,
    left: 10,
    right: 10,
    backgroundColor: "#4A6B4A",
    padding: 16,
    borderRadius: 10,
    zIndex: 1000,
  },
  bannerTitle: { fontWeight: "700", color: "#fff", fontSize: 16 },
  bannerMessage: { color: "#fff", marginTop: 4 },
});
