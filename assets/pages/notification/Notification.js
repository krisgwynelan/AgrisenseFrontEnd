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
  Alert,
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { LinearGradient } from "expo-linear-gradient";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";

// Decode JWT Token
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

// AsyncStorage helper
const addNotification = async (userId, notification) => {
  try {
    const key = `notifications_${userId}`;
    const stored = await AsyncStorage.getItem(key);
    const arr = stored ? JSON.parse(stored) : [];
    const updated = [notification, ...arr];
    await AsyncStorage.setItem(key, JSON.stringify(updated));
    return updated;
  } catch (err) {
    console.error("❌ Failed to store notification:", err);
    return [];
  }
};

const getNotifications = async (userId) => {
  try {
    const key = `notifications_${userId}`;
    const stored = await AsyncStorage.getItem(key);
    return stored ? JSON.parse(stored) : [];
  } catch (err) {
    console.error("❌ Failed to get notifications:", err);
    return [];
  }
};

// Delete specific notification
const deleteNotification = async (userId, notifId, setNotifications) => {
  try {
    const key = `notifications_${userId}`;
    const stored = await AsyncStorage.getItem(key);
    const arr = stored ? JSON.parse(stored) : [];
    const updated = arr.filter((n) => n.id !== notifId);
    await AsyncStorage.setItem(key, JSON.stringify(updated));
    setNotifications(updated);
  } catch (err) {
    console.error("❌ Failed to delete notification:", err);
  }
};

// Notification Item
function NotificationItem({ item, navigation, onDelete }) {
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
      summary: item.summary,
      selectedDate: new Date(item.date).toISOString().split("T")[0],
    });
  };

  const confirmDelete = () => {
    Alert.alert(
      "Delete Notification",
      "Are you sure you want to delete this notification?",
      [
        { text: "Cancel", style: "cancel" },
        { text: "Delete", style: "destructive", onPress: onDelete },
      ]
    );
  };

  return (
    <Animated.View style={{ opacity: fadeAnim }}>
      <View style={styles.notificationItem}>
        <TouchableOpacity style={{ flex: 1 }} onPress={handlePress} activeOpacity={0.9}>
          <View style={styles.rowContainer}>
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
                  {item.date ? new Date(item.date).toLocaleString() : "No date"}
                </Text>
              </View>
            </View>
          </View>
        </TouchableOpacity>

        {/* Delete Button */}
        <TouchableOpacity style={styles.deleteButton} onPress={confirmDelete}>
          <MaterialCommunityIcons name="delete-outline" size={24} color="#D32F2F" />
        </TouchableOpacity>
      </View>
    </Animated.View>
  );
}

export default function NotificationScreen() {
  const [notifications, setNotifications] = useState([]);
  const [connected, setConnected] = useState(false);
  const ws = useRef(null);
  const navigation = useNavigation();
  const [userId, setUserId] = useState(null);
  const reconnectTimer = useRef(null);

  // Load notifications from AsyncStorage
  useEffect(() => {
    const loadNotifications = async () => {
      const token = await AsyncStorage.getItem("userToken");
      if (!token) return;
      const id = decodeToken(token);
      if (!id) return;
      setUserId(id);

      const stored = await getNotifications(id);
      setNotifications(stored);
    };
    loadNotifications();
  }, []);

  // WebSocket connection with auto-reconnect
  useEffect(() => {
    if (!userId) return;

    const connectWebSocket = async () => {
      const token = await AsyncStorage.getItem("userToken");
      if (!token) return;

      ws.current = new WebSocket(`wss://wss://10.62.214.51/ws/notifications/?token=${token}`);

      ws.current.onopen = () => {
        console.log("✅ WebSocket connected!");
        setConnected(true);
        if (reconnectTimer.current) {
          clearTimeout(reconnectTimer.current);
          reconnectTimer.current = null;
        }
      };

      ws.current.onmessage = async (event) => {
        try {
          const data = JSON.parse(event.data);
          const msg = data.message || data;
          const summaryData = msg.summary || data.summary || {};

          const safeSummary = {
            temperature: summaryData.temperature || 0,
            ph: summaryData.ph || 0,
            nitrogen: summaryData.nitrogen || 0,
            phosphorus: summaryData.phosphorus || 0,
            potassium: summaryData.potassium || 0,
          };

          const now = new Date().toISOString();
          const newNotif = {
            id: Date.now().toString(),
            title: msg.title || "🌿 Soil Notification",
            message: typeof msg === "object" ? msg.message || "No message" : msg.toString(),
            summary: safeSummary,
            date: msg.date || now,
          };

          const updated = await addNotification(userId, newNotif);
          setNotifications(updated);
        } catch (err) {
          console.error("❌ Error parsing WebSocket message:", err);
        }
      };

      ws.current.onclose = () => {
        console.warn("⚠️ WebSocket disconnected");
        setConnected(false);
        if (!reconnectTimer.current) {
          reconnectTimer.current = setTimeout(connectWebSocket, 5000);
        }
      };

      ws.current.onerror = (error) => {
        console.error("⚠️ WebSocket error:", error);
        ws.current.close();
      };
    };

    connectWebSocket();
    return () => {
      ws.current?.close();
      if (reconnectTimer.current) clearTimeout(reconnectTimer.current);
    };
  }, [userId]);

  return (
    <LinearGradient colors={["#E8F5E9", "#FFFFFF"]} style={styles.container}>
      <SafeAreaView style={{ flex: 1 }}>
        <View style={styles.headerRow}>
          <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
            <MaterialCommunityIcons name="arrow-left" size={28} color="#2E7D32" />
          </TouchableOpacity>
          <Text style={styles.header}>Notifications</Text>
        </View>

        {!connected && (
          <ActivityIndicator size="large" color="#4CAF50" style={{ marginTop: 20 }} />
        )}

        <FlatList
          data={notifications}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <NotificationItem
              item={item}
              navigation={navigation}
              onDelete={() => deleteNotification(userId, item.id, setNotifications)}
            />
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

// Styles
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
    padding: 8,
    justifyContent: "center",
    alignItems: "center",
  },
  header: {
    fontSize: 24,
    fontWeight: "800",
    color: "#1B5E20",
    flex: 1,
    textAlign: "center",
  },
  notificationItem: {
    flexDirection: "row",
    backgroundColor: "#FFFFFF",
    padding: 16,
    marginHorizontal: 16,
    marginVertical: 8,
    borderRadius: 16,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 6,
    elevation: 4,
    justifyContent: "space-between",
    alignItems: "center",
  },
  rowContainer: { flexDirection: "row", alignItems: "center", flex: 1 },
  iconContainer: {
    backgroundColor: "#E8F5E9",
    borderRadius: 50,
    padding: 10,
    marginRight: 12,
    justifyContent: "center",
    alignItems: "center",
  },
  textContainer: { flex: 1 },
  title: { fontSize: 17, fontWeight: "700", color: "#2E7D32" },
  message: { fontSize: 15, color: "#4B4B4B", marginTop: 4 },
  footerRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 8,
    opacity: 0.6,
  },
  timestamp: { fontSize: 12, color: "#777", marginLeft: 4 },
  deleteButton: {
    marginLeft: 10,
    padding: 6,
    justifyContent: "center",
    alignItems: "center",
  },
  emptyText: {
    textAlign: "center",
    color: "#999",
    marginTop: 60,
    fontSize: 16,
    fontStyle: "italic",
  },
});