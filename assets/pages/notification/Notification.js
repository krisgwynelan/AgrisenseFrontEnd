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

// ✅ Decode JWT Token to extract user ID
const decodeToken = (token) => {
  try {
    const payload = token.split(".")[1];
    const decoded = JSON.parse(atob(payload.replace(/-/g, "+").replace(/_/g, "/")));
    return decoded.user_id || decoded.id;
  } catch (error) {
    console.error("❌ Failed to decode token:", error);
    return null;
  }
};

// ✅ Single notification card
function NotificationItem({ item, navigation }) {
  const fadeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 400,
      useNativeDriver: true,
    }).start();
  }, []);

  const handlePress = () => {
    navigation.navigate("DailySummary", {
      selectedDate: new Date(item.date).toISOString().split("T")[0],
      summary: item.summary, // ✅ Pass the summary data too
    });
  };

  return (
    <Animated.View style={{ opacity: fadeAnim }}>
      <TouchableOpacity
        style={styles.notificationItem}
        onPress={handlePress}
        activeOpacity={0.9}
      >
        <View style={styles.iconContainer}>
          <MaterialCommunityIcons name="leaf" size={32} color="#43A047" />
        </View>

        <View style={styles.textContainer}>
          <Text style={styles.title}>{item.title || "🌿 Soil Update"}</Text>
          <Text style={styles.message} numberOfLines={2}>
            {item.message || "No message content"}
          </Text>

          <View style={styles.footerRow}>
            <MaterialCommunityIcons name="clock-outline" size={14} color="#777" />
            <Text style={styles.timestamp}>
              {item.date ? new Date(item.date).toLocaleString() : "No date available"}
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
  const [userId, setUserId] = useState(null);

  // 🔹 Load notifications for this specific user
  useEffect(() => {
    const loadNotifications = async () => {
      try {
        const token = await AsyncStorage.getItem("userToken");
        if (!token) return;
        const id = decodeToken(token);
        if (!id) return;

        setUserId(id);

        const stored = await AsyncStorage.getItem(`notifications_${id}`);
        if (stored) setNotifications(JSON.parse(stored));
      } catch (err) {
        console.error("❌ Failed to load notifications:", err);
      }
    };
    loadNotifications();
  }, []);

  // 🔹 Setup WebSocket connection
  useEffect(() => {
    if (!userId) return;

    const connectWebSocket = async () => {
      try {
        const token = await AsyncStorage.getItem("userToken");
        if (!token) {
          console.warn("⚠️ No token found in AsyncStorage");
          return;
        }

        const wsUrl = `ws://172.22.102.217:8000/ws/notifications/?token=${token}`;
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

            // ✅ Ensure summary data is extracted properly
            const summaryData =
              msg.summary ||
              data.summary ||
              (typeof msg === "object" && msg.note ? msg : {});

            const now = new Date().toISOString();
            const newNotif = {
              id: Date.now().toString(),
              title: msg.title || "🌿 Soil Notification",
              message:
                typeof msg === "object" ? msg.message || "No message" : msg.toString(),
              summary: summaryData, // ✅ Fixed here
              date: msg.date || now,
            };

            setNotifications((prev) => {
              const updated = [newNotif, ...prev];
              AsyncStorage.setItem(`notifications_${userId}`, JSON.stringify(updated));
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
  }, [userId]);

  return (
    <LinearGradient colors={["#E8F5E9", "#FFFFFF"]} style={styles.container}>
      <SafeAreaView style={{ flex: 1 }}>
        {/* Header */}
        <View style={styles.headerRow}>
          <TouchableOpacity
            onPress={() => navigation.goBack()}
            style={styles.backButton}
            activeOpacity={0.7}
          >
            <MaterialCommunityIcons name="arrow-left" size={28} color="#2E7D32" />
          </TouchableOpacity>
          <Text style={styles.header}>Notifications</Text>
        </View>

        {/* Connection Loader */}
        {!connected && (
          <ActivityIndicator size="large" color="#4CAF50" style={{ marginTop: 20 }} />
        )}

        {/* Notification List */}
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

// ✅ Modern UI styles
const styles = StyleSheet.create({
  container: { flex: 1 },
  headerRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 18,
    marginTop: 10,
    marginBottom: 10,
  },
  backButton: {
    marginRight: 12,
    backgroundColor: "#C8E6C9",
    borderRadius: 50,
    padding: 6,
  },
  header: {
    fontSize: 24,
    fontWeight: "800",
    color: "#1B5E20",
    letterSpacing: 0.5,
  },
  notificationItem: {
    flexDirection: "row",
    alignItems: "flex-start",
    backgroundColor: "#FFFFFF",
    padding: 16,
    marginHorizontal: 15,
    marginVertical: 6,
    borderRadius: 18,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 3 },
    shadowRadius: 6,
    elevation: 3,
  },
  iconContainer: {
    backgroundColor: "#E8F5E9",
    borderRadius: 50,
    padding: 8,
    marginRight: 12,
  },
  textContainer: { flex: 1 },
  title: {
    fontSize: 17,
    fontWeight: "700",
    color: "#2E7D32",
    marginBottom: 2,
  },
  message: {
    fontSize: 15,
    color: "#333",
    marginTop: 4,
    lineHeight: 20,
  },
  footerRow: { flexDirection: "row", alignItems: "center", marginTop: 8 },
  timestamp: { fontSize: 12, color: "#777", marginLeft: 4 },
  emptyText: {
    textAlign: "center",
    color: "#999",
    marginTop: 60,
    fontSize: 16,
    fontStyle: "italic",
  },
});
