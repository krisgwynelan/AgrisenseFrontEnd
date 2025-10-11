import React, { useEffect, useRef, useState } from "react";
import {
  View,
  Text,
  Image,
  StyleSheet,
  Animated,
  Easing,
  TouchableOpacity,
  Modal,
  Pressable,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import * as Notifications from "expo-notifications";
import ChartWebView from "../../../components/ChartWebView";

// 🔹 Thresholds for color coding
const thresholds = {
  temperature: { good: [18, 30], warning: [15, 35], unit: "°C" },
  ph: { good: [6, 7.5], warning: [5.5, 8], unit: "" },
  nitrogen: { good: [20, 50], warning: [10, 60], unit: " mg/kg" },
  phosphorus: { good: [15, 30], warning: [10, 40], unit: " mg/kg" },
  potassium: { good: [100, 250], warning: [80, 300], unit: " mg/kg" },
};

// ✅ Notification handler setup
Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: true,
    shouldSetBadge: false,
  }),
});

// 🔹 Function to color code based on range
const getConditionColor = (value, type) => {
  const range = thresholds[type];
  if (!range) return "#ccc";

  if (value >= range.good[0] && value <= range.good[1]) return "#B7E4C7";
  if (value >= range.warning[0] && value <= range.warning[1]) return "#FFF3B0";
  return "#F8D7DA";
};

const Home = ({ route, navigation }) => {
  const { user } = route.params || {};
  const spinAnim = useRef(new Animated.Value(0)).current;
  const [soilData, setSoilData] = useState(null);
  const [modalVisible, setModalVisible] = useState(false);
  const [selectedType, setSelectedType] = useState(null);

  // 🧠 Main WebSocket logic (soil + notification)
  useEffect(() => {
    let soilSocket;
    let notifSocket;
    let reconnectTimer;

    const connect = () => {
      soilSocket = new WebSocket("ws://192.168.1.113:8000/ws/soil/");
      notifSocket = new WebSocket("ws://192.168.1.113:8000/ws/notifications/");

      // --- SOIL DATA SOCKET ---
      soilSocket.onopen = () => {
        console.log("🌐 Soil WebSocket connected");
      };

      soilSocket.onmessage = (e) => {
        try {
          const message = JSON.parse(e.data);
          console.log("📩 Soil Message:", message);

          if (message.type === "soil_data" || message.type === "soil_update") {
            const data = message.data || message;
            setSoilData(data);

            // 🔹 Save to backend
            fetch("http://192.168.1.113:8000/api/store-reading/", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify(data),
            }).catch((err) =>
              console.error("Sensor Store Error", err)
            );
          }
        } catch (err) {
          console.error("Failed to parse soil WS message:", err);
        }
      };

      soilSocket.onerror = (err) =>
        console.error("Soil WS error:", err.message || err);

      soilSocket.onclose = (ev) => {
        console.log("🔌 Soil WS disconnected", ev?.code, ev?.reason);
        clearTimeout(reconnectTimer);
        reconnectTimer = setTimeout(connect, 3000);
      };

      // --- NOTIFICATION SOCKET ---
      notifSocket.onopen = () =>
        console.log("🌐 Notification WebSocket connected");

      notifSocket.onmessage = async (e) => {
        try {
          const message = JSON.parse(e.data);
          console.log("📩 Notification Message:", message);

          if (message.type === "daily_summary") {
            await Notifications.scheduleNotificationAsync({
              content: {
                title: message.title || "🌙 Daily Soil Summary",
                body:
                  message.message ||
                  "Here’s your daily soil summary — check it out!",
              },
              trigger: null,
            });
          }
        } catch (err) {
          console.error("Failed to parse notif WS message:", err);
        }
      };

      notifSocket.onerror = (err) =>
        console.error("Notif WS error:", err.message || err);

      notifSocket.onclose = (ev) => {
        console.log("🔌 Notif WS disconnected", ev?.code, ev?.reason);
        clearTimeout(reconnectTimer);
        reconnectTimer = setTimeout(connect, 3000);
      };
    };

    connect();

    // --- Cleanup ---
    return () => {
      clearTimeout(reconnectTimer);
      try {
        soilSocket && soilSocket.close();
      } catch {}
      try {
        notifSocket && notifSocket.close();
      } catch {}
    };
  }, []);

  // 🔹 Animation for spinner
  useEffect(() => {
    Animated.loop(
      Animated.timing(spinAnim, {
        toValue: 1,
        duration: 1000,
        easing: Easing.linear,
        useNativeDriver: true,
      })
    ).start();
  }, []);

  const rotateInterpolate = spinAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ["0deg", "360deg"],
  });

  // 🔹 Data box renderer
  const renderDataBox = (label, value, unit, type, icon) => (
    <TouchableOpacity
      onPress={() => {
        setSelectedType(type);
        setModalVisible(true);
      }}
      style={[
        styles.individualBox,
        { backgroundColor: getConditionColor(value, type) },
      ]}
    >
      <Text style={styles.dataText}>
        {icon} {label}: {value}
        {unit}
      </Text>
    </TouchableOpacity>
  );

  // 🔹 Modal content
  const renderModalContent = () => {
    if (!selectedType) return null;
    const info = thresholds[selectedType];
    return (
      <View style={styles.modalView}>
        <Text style={styles.modalTitle}>{selectedType.toUpperCase()} Info</Text>
        <Text style={styles.modalText}>
          ✅ Ideal Range: {info.good[0]} - {info.good[1]} {info.unit}
        </Text>
        <Text style={styles.modalText}>
          ⚠️ Low Range: Below {info.warning[0]} {info.unit}
        </Text>
        <Text style={styles.modalText}>
          ⚠️ High Range: Above {info.warning[1]} {info.unit}
        </Text>

        <Pressable
          style={styles.closeButton}
          onPress={() => setModalVisible(false)}
        >
          <Text style={styles.closeButtonText}>Close</Text>
        </Pressable>
      </View>
    );
  };

  // 🔹 UI
  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Image
          source={require("../../images/logo.png")}
          style={styles.logo}
          resizeMode="contain"
        />
        <Text style={styles.title}>Chart</Text>
        <TouchableOpacity
          onPress={() => navigation.navigate("Notifications")}
          style={styles.notificationIcon}
        >
          <Ionicons name="notifications-outline" size={24} color="#4A6B3E" />
        </TouchableOpacity>
      </View>

      {/* Chart */}
      <ChartWebView sensorData={soilData} />

      {/* Status Section */}
      <View style={styles.statusHeader}>
        <Text style={styles.liveTitle}>Soil Health Status</Text>
        <TouchableOpacity
          onPress={() => navigation.navigate("SoilLog")}
          style={styles.summaryButton}
        >
          <Text style={styles.summaryButtonText}>Summary Status</Text>
        </TouchableOpacity>
      </View>

      {/* Live Data */}
      {soilData ? (
        <View style={styles.readingsContainer}>
          {renderDataBox("Temperature", soilData.temperature, "°C", "temperature", "🌡")}
          {renderDataBox("pH Level", soilData.ph, "", "ph", "🧪")}
          {renderDataBox("Nitrogen", soilData.nitrogen, "", "nitrogen", "🌱")}
          {renderDataBox("Phosphorus (P)", soilData.phosphorus, "", "phosphorus", "🧬")}
          {renderDataBox("Potassium (K)", soilData.potassium, "", "potassium", "⚡")}
        </View>
      ) : (
        <Text style={styles.waitingText}>Waiting for live data...</Text>
      )}

      {/* Modal */}
      <Modal
        transparent
        visible={modalVisible}
        animationType="slide"
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalOverlay}>{renderModalContent()}</View>
      </Modal>

      {/* Bottom Menu */}
      <View style={styles.menuContainer}>
        <TouchableOpacity style={styles.menuButton}>
          <Ionicons name="home-outline" size={22} color="#999" />
          <Text style={[styles.menuText, { color: "#999" }]}>Home</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.menuButton}
          onPress={() => navigation.navigate("Profile")}
        >
          <Ionicons name="person-outline" size={22} color="#4A6B3E" />
          <Text style={styles.menuText}>Profile</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.menuButton}
          onPress={() => navigation.navigate("Map")}
        >
          <Ionicons name="map-outline" size={22} color="#4A6B3E" />
          <Text style={styles.menuText}>Map</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.menuButton}
          onPress={() => navigation.navigate("Guide")}
        >
          <Ionicons name="book-outline" size={22} color="#4A6B3E" />
          <Text style={styles.menuText}>Guide</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.menuButton}
          onPress={() => navigation.navigate("SoilLog")}
        >
          <Ionicons name="document-text-outline" size={22} color="#4A6B3E" />
          <Text style={styles.menuText}>Soil Log</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default Home;

// 🔹 Styles
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#E6F9D5", justifyContent: "space-between" },
  header: {
    flexDirection: "row",
    alignItems: "center",
    paddingTop: 40,
    paddingHorizontal: 20,
    justifyContent: "space-between",
  },
  logo: { width: 40, height: 40 },
  title: { fontSize: 22, fontWeight: "bold", color: "#4A6B3E" },
  notificationIcon: { padding: 5 },
  liveTitle: { fontSize: 18, fontWeight: "600", color: "#3B4E2E" },
  waitingText: { marginTop: 10, fontSize: 16, color: "#555", textAlign: "center" },
  readingsContainer: { width: "90%", alignSelf: "center", marginBottom: 20 },
  individualBox: { padding: 15, borderRadius: 12, marginBottom: 10 },
  dataText: { fontSize: 15, color: "#333" },
  menuContainer: {
    flexDirection: "row",
    justifyContent: "space-around",
    paddingVertical: 12,
    borderTopWidth: 1,
    borderTopColor: "#ccc",
    backgroundColor: "#ffffff",
  },
  menuButton: { alignItems: "center" },
  menuText: { fontSize: 13, marginTop: 4, color: "#4A6B3E" },
  statusHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 15,
    paddingHorizontal: 20,
  },
  summaryButton: {
    backgroundColor: "#4A6B3E",
    paddingVertical: 6,
    paddingHorizontal: 10,
    borderRadius: 8,
  },
  summaryButtonText: { color: "#fff", fontWeight: "600", fontSize: 12 },
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "center",
    alignItems: "center",
  },
  modalView: {
    backgroundColor: "#fff",
    padding: 20,
    borderRadius: 12,
    width: "80%",
    alignItems: "center",
  },
  modalTitle: { fontSize: 18, fontWeight: "bold", marginBottom: 10 },
  modalText: { fontSize: 15, marginBottom: 5, textAlign: "center" },
  closeButton: {
    marginTop: 15,
    backgroundColor: "#4A6B3E",
    paddingHorizontal: 20,
    paddingVertical: 8,
    borderRadius: 8,
  },
  closeButtonText: { color: "#fff", fontWeight: "600" },
});
