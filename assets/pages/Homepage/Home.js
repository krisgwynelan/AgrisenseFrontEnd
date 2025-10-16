// Home.js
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
  ScrollView,
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { Ionicons } from "@expo/vector-icons";
import ChartWebView from "../../../components/ChartWebView";

const thresholds = {
  temperature: { good: [18, 30], warning: [15, 35], unit: "°C", icon: "thermometer-outline" },
  ph: { good: [6, 7.5], warning: [5.5, 8], unit: "", icon: "beaker-outline" },
  nitrogen: { good: [20, 50], warning: [10, 60], unit: " mg/kg", icon: "leaf-outline" },
  phosphorus: { good: [15, 30], warning: [10, 40], unit: " mg/kg", icon: "color-filter-outline" },
  potassium: { good: [100, 250], warning: [80, 300], unit: " mg/kg", icon: "flask-outline" },
};

// ✅ Function for color condition
const getConditionColor = (value, type) => {
  const range = thresholds[type];
  if (!range || value == null) return "#ccc";
  if (value >= range.good[0] && value <= range.good[1]) return "#B7E4C7"; // good
  if (value >= range.warning[0] && value <= range.warning[1]) return "#FFF3B0"; // warning
  return "#F8D7DA"; // poor
};

const Home = ({ navigation }) => {
  const [soilData, setSoilData] = useState(null);
  const [modalVisible, setModalVisible] = useState(false);
  const spinAnim = useRef(new Animated.Value(0)).current;
  const ws = useRef(null);
  const reconnectTimer = useRef(null);

  // ✅ Connect WebSocket using stored token
  const connectWebSocket = async () => {
    const token = await AsyncStorage.getItem("userToken"); // must match Login.js
    if (!token) {
      console.warn("⚠️ No token found in storage. Please log in again.");
      return;
    }

    const wsUrl = `ws://192.168.1.23:8000/ws/soil/?token=${token}`;
      ws.current = new WebSocket(wsUrl);

    ws.current = new WebSocket(wsUrl);

    ws.current.onopen = () => {
      console.log("✅ Soil WebSocket connected");
    };

    ws.current.onmessage = (e) => {
      try {
        const msg = JSON.parse(e.data);
        if (msg.type === "soil_update") {
          console.log("🌱 Received soil update:", msg.data);
          setSoilData(msg.data);
        }
      } catch (err) {
        console.error("Failed to parse soil data:", err);
      }
    };

    ws.current.onerror = (err) => {
      console.error("❌ Soil WS error:", err?.message || err);
    };

    ws.current.onclose = () => {
      console.warn("⚠️ Soil WebSocket disconnected, retrying in 5s...");
      reconnectTimer.current = setTimeout(connectWebSocket, 5000);
    };
  };

  useEffect(() => {
    connectWebSocket();

    // Loading animation for chart spinner
    Animated.loop(
      Animated.timing(spinAnim, {
        toValue: 1,
        duration: 1000,
        easing: Easing.linear,
        useNativeDriver: true,
      })
    ).start();

    return () => {
      ws.current?.close();
      clearTimeout(reconnectTimer.current);
    };
  }, []);

  // ✅ Auto-send soil data to backend
  useEffect(() => {
    if (soilData) {
      fetch("http://192.168.1.23:8000/api/store-reading/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(soilData),
      }).catch((err) => console.error("Sensor Store Error", err));
    }
  }, [soilData]);

  // ✅ Render one soil data box
  const renderDataBox = (label, value, unit, type) => (
    <View style={[styles.individualBox, { backgroundColor: getConditionColor(value, type) }]}>
      <Text style={styles.dataText}>
        {label}: {value != null ? value : "N/A"}
        {unit}
      </Text>
    </View>
  );

  // ✅ Modal for detailed soil data
  const renderAllStatuses = () => {
    if (!soilData) return <Text>No data available</Text>;

    return (
      <View style={styles.modalView}>
        <Text style={styles.modalTitle}>Soil Health Overview</Text>

        <ScrollView showsVerticalScrollIndicator={false}>
          {Object.keys(thresholds).map((type) => {
            const info = thresholds[type];
            const value = soilData[type];
            const bgColor = getConditionColor(value, type);

            return (
              <View key={type} style={[styles.statusCard, { backgroundColor: bgColor }]}>
                <View style={styles.statusHeader}>
                  <Ionicons name={info.icon} size={22} color="#333" style={styles.statusIcon} />
                  <Text style={styles.statusTitle}>{type.toUpperCase()}</Text>
                </View>
                <Text style={styles.statusValue}>
                  Current: {value ?? "N/A"}
                  {info.unit}
                </Text>
                <Text style={styles.statusRange}>
                  Ideal Range: {info.good[0]} – {info.good[1]} {info.unit}
                </Text>
              </View>
            );
          })}
        </ScrollView>

        <Pressable style={styles.closeButton} onPress={() => setModalVisible(false)}>
          <Text style={styles.closeButtonText}>Close</Text>
        </Pressable>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Image source={require("../../images/logo.png")} style={styles.logo} resizeMode="contain" />
        <Text style={styles.title}>Chart</Text>
        <TouchableOpacity onPress={() => navigation.navigate("Notifications")}>
          <Ionicons name="notifications-outline" size={24} color="#4A6B3E" />
        </TouchableOpacity>
      </View>

      {/* Chart Component */}
      <ChartWebView sensorData={soilData} />

      {/* Soil Data Section */}
      <View style={styles.statusHeaderContainer}>
        <Text style={styles.liveTitle}>Soil Health Status</Text>
      </View>

      {soilData ? (
        <View style={styles.readingsContainer}>
          {renderDataBox("Temperature", soilData.temperature, "°C", "temperature")}
          {renderDataBox("pH Level", soilData.ph, "", "ph")}
          {renderDataBox("Nitrogen", soilData.nitrogen, "", "nitrogen")}
          {renderDataBox("Phosphorus (P)", soilData.phosphorus, "", "phosphorus")}
          {renderDataBox("Potassium (K)", soilData.potassium, "", "potassium")}

          <View style={styles.buttonRow}>
            <TouchableOpacity
              style={styles.summaryButton}
              onPress={() => navigation.navigate("SoilLog")}
            >
              <Text style={styles.summaryButtonText}>Summary Status</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.summaryButton} onPress={() => setModalVisible(true)}>
              <Text style={styles.summaryButtonText}>View All Status</Text>
            </TouchableOpacity>
          </View>
        </View>
      ) : (
        <Text style={styles.waitingText}>Waiting for live data...</Text>
      )}

      {/* Modal */}
      <Modal transparent visible={modalVisible} animationType="slide">
        <View style={styles.modalOverlay}>{renderAllStatuses()}</View>
      </Modal>

      {/* Bottom Menu */}
      <View style={styles.menuContainer}>
        <TouchableOpacity style={styles.menuButton}>
          <Ionicons name="home-outline" size={22} color="#999" />
          <Text style={[styles.menuText, { color: "#999" }]}>Home</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.menuButton} onPress={() => navigation.navigate("Profile")}>
          <Ionicons name="person-outline" size={22} color="#4A6B3E" />
          <Text style={styles.menuText}>Profile</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.menuButton} onPress={() => navigation.navigate("Map")}>
          <Ionicons name="map-outline" size={22} color="#4A6B3E" />
          <Text style={styles.menuText}>Map</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.menuButton} onPress={() => navigation.navigate("Guide")}>
          <Ionicons name="book-outline" size={22} color="#4A6B3E" />
          <Text style={styles.menuText}>Guide</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.menuButton} onPress={() => navigation.navigate("SoilLog")}>
          <Ionicons name="document-text-outline" size={22} color="#4A6B3E" />
          <Text style={styles.menuText}>Soil Log</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default Home;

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
  liveTitle: { fontSize: 18, fontWeight: "600", marginBottom: 15, color: "#3B4E2E" },
  waitingText: { marginTop: 10, fontSize: 16, color: "#555", textAlign: "center" },
  readingsContainer: { width: "90%", alignSelf: "center", marginBottom: 20 },
  individualBox: { padding: 15, borderRadius: 12, marginBottom: 10, elevation: 2 },
  dataText: { fontSize: 15, color: "#333" },
  statusHeaderContainer: { flexDirection: "row", justifyContent: "center", alignItems: "center", marginTop: 15 },
  buttonRow: { flexDirection: "row", justifyContent: "center", marginTop: 10 },
  summaryButton: {
    backgroundColor: "#4A6B3E",
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 10,
    marginHorizontal: 8,
    elevation: 2,
  },
  summaryButtonText: { color: "#fff", fontWeight: "600", fontSize: 13 },
  modalOverlay: { flex: 1, backgroundColor: "rgba(0,0,0,0.4)", justifyContent: "center", alignItems: "center" },
  modalView: { backgroundColor: "#fff", padding: 20, borderRadius: 15, width: "85%", maxHeight: "80%", elevation: 5 },
  modalTitle: { fontSize: 18, fontWeight: "bold", marginBottom: 15, textAlign: "center" },
  statusCard: { padding: 15, borderRadius: 12, marginBottom: 12 },
  statusHeader: { flexDirection: "row", alignItems: "center", marginBottom: 5 },
  statusIcon: { marginRight: 8 },
  statusTitle: { fontSize: 16, fontWeight: "600" },
  statusValue: { fontSize: 14, marginBottom: 2 },
  statusRange: { fontSize: 13, color: "#555" },
  closeButton: { marginTop: 15, backgroundColor: "#4A6B3E", paddingHorizontal: 20, paddingVertical: 10, borderRadius: 10, alignSelf: "center" },
  closeButtonText: { color: "#fff", fontWeight: "600" },
  menuContainer: { flexDirection: "row", justifyContent: "space-around", paddingVertical: 12, borderTopWidth: 1, borderTopColor: "#ccc", backgroundColor: "#fff" },
  menuButton: { alignItems: "center" },
  menuText: { fontSize: 13, marginTop: 4, color: "#4A6B3E" },
});