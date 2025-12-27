import React, { useEffect, useRef, useState } from "react";
import {
  View,
  Text,
  Image,
  StyleSheet,
  Animated,
  Easing,
  TouchableOpacity,
  ScrollView,
  Modal,
  Pressable,
  BackHandler,
  Dimensions,
  SafeAreaView,
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { Ionicons } from "@expo/vector-icons";
import { LineChart } from "react-native-chart-kit";
import * as NavigationBar from "expo-navigation-bar";  // ✅ ADD THIS

const screenWidth = Dimensions.get("window").width;



// ✅ Thresholds based on Department of Agriculture chart
const thresholds = {
  temperature: { good: [18, 25], warning: [10, 30], unit: "°C", icon: "thermometer-outline" },
  ph: { good: [6.0, 7.5], warning: [5.5, 8.0], unit: "", icon: "beaker-outline" },
  nitrogen: { good: [40, 90], warning: [30, 100], unit: "mg/kg", icon: "leaf-outline" },
  phosphorus: { good: [40, 80], warning: [30, 90], unit: "mg/kg", icon: "color-filter-outline" },
  potassium: { good: [60, 120], warning: [40, 150], unit: "mg/kg", icon: "flask-outline" },
};

// ✅ Determine color based on value
const getConditionColor = (value, type) => {
  const range = thresholds[type];
  if (!range || value == null) return "#E0E0E0"; // grey - no data

  if (value >= range.good[0] && value <= range.good[1]) return "#A5D6A7"; // green (good)
  if (value >= range.warning[0] && value <= range.warning[1]) return "#FFF59D"; // yellow (warning)
  return "#EF9A9A"; // red (critical)
};

export default function Home({ navigation }) {
  const [soilData, setSoilData] = useState(null);
  const [chartData, setChartData] = useState({
    labels: [],
    temperature: [],
    ph: [],
    nitrogen: [],
    phosphorus: [],
    potassium: [],
  });
  const [latestTime, setLatestTime] = useState("");
  const [notifCount, setNotifCount] = useState(0);
  const [modalVisible, setModalVisible] = useState(false);
  const spinAnim = useRef(new Animated.Value(0)).current;
  const ws = useRef(null);
  const reconnectTimer = useRef(null);
  const isManuallyClosed = useRef(false);

  // Prevent accidental exit
  useEffect(() => {
    const backHandler = BackHandler.addEventListener("hardwareBackPress", () => true);
    return () => backHandler.remove();
  }, []);

  useEffect(() => {
    NavigationBar.setVisibilityAsync("hidden");
    NavigationBar.setBehaviorAsync("overlay-swipe");
  }, []);

  // Load notification count
  useEffect(() => {
    const loadNotif = async () => {
      const storedCount = await AsyncStorage.getItem("notifCount");
      if (storedCount) setNotifCount(parseInt(storedCount));
    };

    loadNotif();
    const unsubscribe = navigation.addListener("focus", loadNotif);
    return unsubscribe;
  }, [navigation]);

  // WebSocket connection
  const connectWebSocket = async () => {
    const token = await AsyncStorage.getItem("userToken");
    if (!token) return;

    if (ws.current && ws.current.readyState === WebSocket.OPEN) return;

    clearTimeout(reconnectTimer.current);
    const socket = new WebSocket(`ws://192.168.254.200:8000/ws/soil/?token=${token}`);
    ws.current = socket;

    socket.onopen = () => console.log("✅ Connected to Soil WebSocket");

    socket.onmessage = async (e) => {
      try {
        const msg = JSON.parse(e.data);

        if (msg.type === "soil_update") {
          const data = msg.data;
          const parsed = {};
          for (let k in data) parsed[k] = parseFloat(data[k]) || null;

          setSoilData(parsed);

          const now = new Date();
          setLatestTime(now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", second: "2-digit" }));

          setChartData((prev) => {
            const limit = 10;
            return {
              labels: Array(limit).fill(""),
              temperature: [...prev.temperature, parsed.temperature ?? 0].slice(-limit),
              ph: [...prev.ph, parsed.ph ?? 0].slice(-limit),
              nitrogen: [...prev.nitrogen, parsed.nitrogen ?? 0].slice(-limit),
              phosphorus: [...prev.phosphorus, parsed.phosphorus ?? 0].slice(-limit),
              potassium: [...prev.potassium, parsed.potassium ?? 0].slice(-limit),
            };
          });
        }

        if (msg.type === "notification") {
          setNotifCount((p) => {
            const newCount = p + 1;
            AsyncStorage.setItem("notifCount", newCount.toString());
            return newCount;
          });
        }
      } catch (err) {
        console.error("Parse Error:", err);
      }
    };

    socket.onerror = (err) => console.error("WebSocket error:", err.message);
    socket.onclose = () => {
      if (!isManuallyClosed.current) {
        console.log("Reconnecting in 5s...");
        reconnectTimer.current = setTimeout(connectWebSocket, 5000);
      }
    };
  };

  useEffect(() => {
    connectWebSocket();
    Animated.loop(
      Animated.timing(spinAnim, { toValue: 1, duration: 1500, easing: Easing.linear, useNativeDriver: true })
    ).start();

    return () => {
      isManuallyClosed.current = true;
      clearTimeout(reconnectTimer.current);
      ws.current?.close();
    };
  }, []);

  // ✅ Colored data boxes
  const renderDataBox = (label, value, unit, type) => (
    <View style={[styles.dataBox, { backgroundColor: getConditionColor(value, type) }]}>
      <Ionicons name={thresholds[type].icon} size={24} color="#2E4723" style={{ marginBottom: 4 }} />
      <Text style={styles.dataLabel}>{label}</Text>
      <Text style={styles.dataValue}>{value != null ? `${value}${unit}` : "N/A"}</Text>
    </View>
  );

  const renderChart = () => (
    <View style={styles.chartContainer}>
      {chartData.temperature.length === 0 ? (
        <Text style={styles.waitingText}>Waiting for live data...</Text>
      ) : (
        <LineChart
          data={{
            labels: chartData.labels,
            datasets: [
              { data: chartData.temperature, color: () => "#e74c3c" },
              { data: chartData.ph, color: () => "#3498db" },
              { data: chartData.nitrogen, color: () => "#2ecc71" },
              { data: chartData.phosphorus, color: () => "#f39c12" },
              { data: chartData.potassium, color: () => "#9b59b6" },
            ],
            legend: ["Temp", "pH", "N", "P", "K"],
          }}
          width={screenWidth - 40}
          height={240}
          chartConfig={{
            backgroundColor: "#F8FFF4",
            backgroundGradientFrom: "#D9FDD3",
            backgroundGradientTo: "#F1F8E9",
            decimalPlaces: 2,
            color: (opacity = 1) => `rgba(0, 0, 0, ${opacity})`,
            labelColor: () => "#333",
          }}
          bezier
          style={styles.chartStyle}
        />
      )}
      <Text style={styles.timeText}>Time Update: {latestTime}</Text>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Image source={require("../../images/logo.png")} style={styles.logo} />
        <Text style={styles.headerTitle}>Soil Health Monitor</Text>
        <TouchableOpacity
          onPress={async () => {
            navigation.navigate("Notifications");
            setNotifCount(0);
            await AsyncStorage.setItem("notifCount", "0");
          }}
          style={{ position: "relative" }}
        >
          <Ionicons name="notifications-outline" size={28} color="#3B4E2E" />
          {notifCount > 0 && (
            <View style={styles.badge}>
              <Text style={styles.badgeText}>{notifCount}</Text>
            </View>
          )}
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContainer}>
        {renderChart()}

        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>🌿 Soil Health Status</Text>
        </View>

        {soilData ? (
          <View style={styles.readingsContainer}>
            {renderDataBox("Temperature", soilData.temperature, "°C", "temperature")}
            {renderDataBox("pH Level", soilData.ph, "", "ph")}
            {renderDataBox("Nitrogen", soilData.nitrogen, " mg/kg", "nitrogen")}
            {renderDataBox("Phosphorus", soilData.phosphorus, " mg/kg", "phosphorus")}
            {renderDataBox("Potassium", soilData.potassium, " mg/kg", "potassium")}
          </View>
        ) : (
          <Text style={styles.waitingText}>Waiting for data...</Text>
        )}

        <TouchableOpacity style={styles.viewAllButton} onPress={() => setModalVisible(true)}>
          <Text style={styles.viewAllText}>View Detailed Report</Text>
        </TouchableOpacity>
      </ScrollView>

      {/* FOOTER */}
      <View style={styles.footer}>
        {[
          { name: "home-outline", label: "Home" },
          { name: "person-outline", label: "Profile", route: "Profile" },
          { name: "map-outline", label: "Map", route: "Map" },
          { name: "book-outline", label: "Guide", route: "Guide" },
          { name: "document-text-outline", label: "Soil Log", route: "SoilLog" },
        ].map((item, i) => (
          <TouchableOpacity key={i} style={styles.footerBtn} onPress={() => item.route && navigation.navigate(item.route)}>
            <Ionicons name={item.name} size={22} color="#4A6B3E" />
            <Text style={styles.footerText}>{item.label}</Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* MODAL */}
      <Modal transparent visible={modalVisible} animationType="slide">
        <View style={styles.modalOverlay}>
          <View style={styles.modalBox}>
            <Text style={styles.modalTitle}>Detailed Soil Overview</Text>
            <ScrollView>
              {Object.keys(thresholds).map((type) => {
                const info = thresholds[type];
                const value = soilData?.[type];
                return (
                  <View key={type} style={[styles.statusCard, { backgroundColor: getConditionColor(value, type) }]}>
                    <View style={{ flexDirection: "row", alignItems: "center" }}>
                      <Ionicons name={info.icon} size={22} color="#2F4F2F" />
                      <Text style={styles.statusTitle}>{type.toUpperCase()}</Text>
                    </View>
                    <Text style={styles.statusValue}>
                      Current: {value ?? "N/A"}
                      {info.unit}
                    </Text>
                    <Text style={styles.statusRange}>
                      Ideal Range: {info.good[0]} - {info.good[1]} {info.unit}
                    </Text>
                  </View>
                );
              })}
            </ScrollView>
            <Pressable style={styles.closeBtn} onPress={() => setModalVisible(false)}>
              <Text style={styles.closeText}>Close</Text>
            </Pressable>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#F1F8E9" },
  scrollContainer: { paddingBottom: 120 },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    paddingVertical: 15,
    backgroundColor: "#D0E8B5",
    elevation: 4,
    top: 10,
  },
  logo: { width: 40, height: 40 },
  headerTitle: { fontSize: 20, fontWeight: "bold", color: "#2E4723", textAlign: "center" },
  badge: {
    position: "absolute",
    top: -4,
    right: -6,
    backgroundColor: "#E53935",
    borderRadius: 10,
    width: 18,
    height: 18,
    alignItems: "center",
    justifyContent: "center",
  },
  badgeText: { color: "#fff", fontSize: 10, fontWeight: "bold" },
  chartContainer: {
    backgroundColor: "#fff",
    margin: 16,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
    padding: 12,
    shadowColor: "#000",
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 3,
  },
  chartStyle: { borderRadius: 12 },
  sectionHeader: { alignItems: "center", marginVertical: 10 },
  sectionTitle: { fontSize: 18, fontWeight: "bold", color: "#3B4E2E", textAlign: "center" },
  readingsContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center",
    gap: 10,
    paddingHorizontal: 10,
  },
  dataBox: {
    width: "45%",
    borderRadius: 14,
    paddingVertical: 12,
    alignItems: "center",
    shadowColor: "#000",
    shadowOpacity: 0.15,
    shadowRadius: 5,
    elevation: 2,
  },
  dataLabel: { fontSize: 14, color: "#2F4F2F" },
  dataValue: { fontSize: 16, fontWeight: "bold", color: "#1B4332" },
  waitingText: { textAlign: "center", marginVertical: 10, color: "#666" },
  viewAllButton: {
    backgroundColor: "#4A6B3E",
    padding: 12,
    marginTop: 15,
    marginHorizontal: 60,
    borderRadius: 12,
    alignItems: "center",
  },
  viewAllText: { color: "#fff", fontWeight: "bold" },
  timeText: { textAlign: "center", fontSize: 13, marginTop: 4, color: "#444" },
  footer: {
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "center",
    backgroundColor: "#fff",
    borderTopWidth: 1,
    borderColor: "#ccc",
    paddingVertical: 8,
    position: "absolute",
    bottom: 0,
    width: "100%",
  },
  footerBtn: { alignItems: "center" },
  footerText: { fontSize: 12, color: "#4A6B3E" },
  modalOverlay: { flex: 1, backgroundColor: "rgba(0,0,0,0.4)", justifyContent: "center", alignItems: "center" },
  modalBox: { backgroundColor: "#fff", borderRadius: 15, padding: 20, width: "85%", maxHeight: "80%" },
  modalTitle: { fontSize: 20, fontWeight: "bold", color: "#3B4E2E", marginBottom: 10, textAlign: "center" },
  statusCard: { padding: 10, borderRadius: 10, marginBottom: 10 },
  statusTitle: { fontSize: 15, fontWeight: "bold", marginLeft: 6, color: "#2F4F2F" },
  statusValue: { color: "#333", fontSize: 13 },
  statusRange: { color: "#555", fontSize: 12 },
  closeBtn: { backgroundColor: "#4A6B3E", padding: 10, borderRadius: 10, marginTop: 10, alignSelf: "center" },
  closeText: { color: "#fff", fontWeight: "bold" },
});