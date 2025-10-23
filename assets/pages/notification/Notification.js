import React, { useEffect, useState, useRef } from "react";
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  SafeAreaView,
  ActivityIndicator,
  TouchableOpacity,
  Animated,
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { LinearGradient } from "expo-linear-gradient";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";

function NotificationItem({ item, navigation }) {
  const fadeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 400,
      useNativeDriver: true,
    }).start();
  }, []);

  return (
    <Animated.View style={{ opacity: fadeAnim }}>
      <TouchableOpacity
        style={styles.notificationItem}
        onPress={() =>
          navigation.navigate("DailySummary", {
            data: item.summary || {},
            date: item.date,
            message: item.message,
          })
        }
        activeOpacity={0.8}
      >
        <View style={styles.iconContainer}>
          <MaterialCommunityIcons name="leaf-circle" size={35} color="#43A047" />
        </View>

        <View style={styles.textContainer}>
          <Text style={styles.title}>{item.title || "🌿 Soil Update"}</Text>
          <Text style={styles.message} numberOfLines={2}>
            {item.message || "No message content"}
          </Text>

          <View style={styles.footerRow}>
            <MaterialCommunityIcons name="clock-outline" size={14} color="#777" />
            <Text style={styles.timestamp}>
              {item.date
                ? new Date(item.date).toLocaleString()
                : "No date available"}
            </Text>
          </View>
        </View>
      </TouchableOpacity>
    </Animated.View>
  );
}

export default function NotificationScreen() {
  const [notifications, setNotifications] = useState([]);
  const [connected, setConnected] = useState(false);
  const ws = useRef(null);
  const navigation = useNavigation();

  // 🔹 Load notifications from storage
  useEffect(() => {
    const loadNotifications = async () => {
      try {
        const stored = await AsyncStorage.getItem("notifications");
        if (stored) setNotifications(JSON.parse(stored));
      } catch (err) {
        console.error("❌ Failed to load notifications:", err);
      }
    };
    loadNotifications();
  }, []);

  // 🔹 Setup WebSocket
  useEffect(() => {
    const connectWebSocket = async () => {
      try {
        const token = await AsyncStorage.getItem("userToken");
        if (!token) {
          console.warn("⚠️ No token found in AsyncStorage");
          return;
        }

        const wsUrl = `ws://192.168.1.23:8000/ws/notifications/?token=${token}`;
        console.log("🔌 Connecting to:", wsUrl);

        ws.current = new WebSocket(wsUrl);

        ws.current.onopen = () => {
          console.log("✅ WebSocket connected!");
          setConnected(true);
        };

        ws.current.onmessage = async (event) => {
          console.log("📩 Message received:", event.data);

          try {
            const data = JSON.parse(event.data);
            const msg = data.message || data;

            // 🕓 REAL-TIME TIMESTAMP (no truncation)
            const now = new Date();
            const timestamp = now.toISOString(); // full ISO timestamp (e.g., 2025-10-23T01:45:37.123Z)

            const newNotif = {
              id: Date.now().toString(),
              title: msg.title || "🌿 Soil Notification",
              message:
                typeof msg === "object"
                  ? msg.message || "No message content"
                  : msg,
              summary: msg.summary || {},
              date: timestamp, // ✅ store full time, not just date
            };

            setNotifications((prev) => {
              const updated = [newNotif, ...prev];
              AsyncStorage.setItem("notifications", JSON.stringify(updated));
              return updated;
            });

            console.log("💾 Stored notification:", newNotif);
          } catch (err) {
            console.error("❌ Error parsing message:", err);
          }
        };

        ws.current.onclose = () => {
          console.warn("⚠️ WebSocket disconnected");
          setConnected(false);
        };

        ws.current.onerror = (error) => {
          console.error("⚠️ WebSocket error:", error);
        };
      } catch (err) {
        console.error("❌ Error connecting WebSocket:", err);
      }
    };

    connectWebSocket();

    return () => {
      if (ws.current) ws.current.close();
    };
  }, []);

  return (
    <LinearGradient colors={["#E8F5E9", "#FFFFFF"]} style={styles.container}>
      <SafeAreaView style={{ flex: 1 }}>
        {/* 🔙 Back Button + Header */}
        <View style={styles.headerRow}>
          <TouchableOpacity
            onPress={() => navigation.goBack()}
            style={styles.backButton}
            activeOpacity={0.7}
          >
            <MaterialCommunityIcons
              name="arrow-left"
              size={28}
              color="#2E7D32"
            />
          </TouchableOpacity>
          <Text style={styles.header}>Notifications</Text>
        </View>

        {!connected && (
          <ActivityIndicator
            size="large"
            color="#4CAF50"
            style={{ marginTop: 20 }}
          />
        )}

        <FlatList
          data={notifications}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <NotificationItem item={item} navigation={navigation} />
          )}
          ListEmptyComponent={
            <Text style={styles.emptyText}>No notifications yet 🌱</Text>
          }
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingBottom: 20 }}
        />
      </SafeAreaView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  headerRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 15,
    marginTop: 10,
    marginBottom: 10,
  },
  backButton: {
    marginRight: 10,
    backgroundColor: "#E8F5E9",
    borderRadius: 50,
    padding: 6,
  },
  header: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#1B5E20",
  },
  notificationItem: {
    flexDirection: "row",
    alignItems: "flex-start",
    backgroundColor: "#FFFFFF",
    padding: 15,
    marginHorizontal: 15,
    marginVertical: 6,
    borderRadius: 16,
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 6,
    elevation: 3,
  },
  iconContainer: {
    backgroundColor: "#E8F5E9",
    borderRadius: 50,
    padding: 8,
    marginRight: 10,
  },
  textContainer: {
    flex: 1,
  },
  title: {
    fontSize: 17,
    fontWeight: "700",
    color: "#2E7D32",
  },
  message: {
    fontSize: 15,
    color: "#333",
    marginTop: 4,
  },
  footerRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 6,
  },
  timestamp: {
    fontSize: 12,
    color: "#777",
    marginLeft: 4,
  },
  emptyText: {
    textAlign: "center",
    color: "#999",
    marginTop: 60,
    fontSize: 16,
  },
});
