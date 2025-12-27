  import React, { useEffect, useState, useRef } from "react";
  import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    ScrollView,
    Image,
    Modal,
    ActivityIndicator,
  } from "react-native";
  import { Calendar } from "react-native-calendars";
  import { useNavigation } from "@react-navigation/native";
  import { Ionicons } from "@expo/vector-icons";
  import AsyncStorage from "@react-native-async-storage/async-storage";

  export default function SoilLog() {
    const navigation = useNavigation();
    const [availableDates, setAvailableDates] = useState({});
    const [modalVisible, setModalVisible] = useState(false);
    const [modalTitle, setModalTitle] = useState("");
    const [modalMessage, setModalMessage] = useState("");
    const [loadingSummary, setLoadingSummary] = useState(false);
    const [liveData, setLiveData] = useState(null);
    const socketRef = useRef(null);
    const today = new Date().toISOString().split("T")[0];

    const BASE_URL = "http://192.168.254.200:8000";

    // 🔁 Load summaries on start
    useEffect(() => {
      loadSummaries();
    }, []);

    // 🔁 Auto-refresh every 30 seconds
    useEffect(() => {
      const refresh = setInterval(() => loadSummaries(), 30000);
      return () => clearInterval(refresh);
    }, []);

    // 📌 Load daily summaries
    const loadSummaries = async () => {
      try {
        const token = await AsyncStorage.getItem("userToken");
        if (!token) return;

        const res = await fetch(`${BASE_URL}/api/soil-summary/`, {
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
        });

        const result = await res.json();
        const marked = {};

        if (result.data) {
          result.data.forEach((s) => {
            marked[s.date] = { marked: true, dotColor: "#4A6B3E" };
          });
        }

        setAvailableDates(marked);
      } catch (err) {
        console.error("⚠️ Error loading summaries:", err);
      }
    };

    // 🔌 WebSocket (real-time soil data)
    useEffect(() => {
      const connectWS = async () => {
        try {
          const token = await AsyncStorage.getItem("userToken");
          if (!token) return;

          const ws = new WebSocket(
            `ws://192.168.254.200:8000/ws/soil/?token=${token}`
          );

          socketRef.current = ws;

          ws.onopen = () => console.log("✅ WebSocket connected (SoilLog)");

          ws.onmessage = (event) => {
            try {
              const msg = JSON.parse(event.data);
              if (msg.type === "soil_update" && msg.data) {
                setLiveData({
                  temperature: msg.data.temperature,
                  ph: msg.data.ph,
                  nitrogen: msg.data.nitrogen,
                  phosphorus: msg.data.phosphorus,
                  potassium: msg.data.potassium,
                  timestamp: new Date().toISOString(),
                });
              }
            } catch (err) {
              console.warn("⚠️ WS parse error");
            }
          };

          ws.onclose = () => console.warn("🔌 WebSocket closed (SoilLog)");
        } catch (err) {
          console.error("WebSocket error:", err);
        }
      };

      connectWS();

      return () => socketRef.current?.close();
    }, []);

    const showModal = (title, message) => {
      setModalTitle(title);
      setModalMessage(message);
      setModalVisible(true);
    };

    // 📌 Handle day tap
      const handleDayPress = async (day) => {
      const selected = day.dateString;

      // Block future dates
      if (selected > today) {
        showModal("Invalid Date", "You can only select past or current dates.");
        return;
      }

      try {
        setLoadingSummary(true);
        const token = await AsyncStorage.getItem("userToken");
        if (!token) {
          showModal("Error", "Missing token. Please log in again.");
          return;
        }

        const res = await fetch(
          `${BASE_URL}/api/soil-summary/?date=${selected}`,
          {
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${token}`,
            },
          }
        );

        const result = await res.json();

        if (result.data && result.data.length > 0) {
          const summary = result.data[result.data.length - 1];

          // Store summary only if not already stored (optional)
          if (!availableDates[selected]) {
            await fetch(`${BASE_URL}/api/store-daily-summary/`, {
              method: "POST",
              headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${token}`,
              },
              body: JSON.stringify({
                date: selected,
                temperature: summary.temperature,
                ph: summary.ph,
                nitrogen: summary.nitrogen,
                phosphorus: summary.phosphorus,
                potassium: summary.potassium,
              }),
            });

            console.log(`📝 Soil summary stored for ${selected}`);
          }

          navigation.navigate("DailySummary", {
            selectedDate: selected,
            summary,
          });
        } else {
          showModal("No Data", "No summary available for this date.");
        }
      } catch (err) {
        console.error("⚠️ Fetch error:", err);
        showModal("Error", "Failed to load summary data.");
      } finally {
        setLoadingSummary(false);
      }
    };


    return (
      <ScrollView style={styles.container}>
        <View style={styles.header}>
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => navigation.goBack()}
          >
            <Ionicons name="arrow-back" size={20} color="#fff" />
          </TouchableOpacity>
          <Text style={styles.headerText}>Soil Log</Text>
          <Image source={require("../../images/logo.png")} style={styles.logo} />
        </View>

        {/* Calendar */}
        <View style={styles.calendarCard}>
          <Calendar
            onDayPress={handleDayPress}
            markedDates={{
              ...availableDates,
              [today]: { selected: true, selectedColor: "#4A6B3E" },
              
            }}
            maxDate={today}
            theme={{
              selectedDayBackgroundColor: "#4A6B3E",
              todayTextColor: "#4A6B3E",
              arrowColor: "#4A6B3E",
              textMonthFontWeight: "bold",
            }}
          />
        </View>

        {loadingSummary && (
          <ActivityIndicator size="large" color="#4A6B3E" style={{ margin: 20 }} />
        )}

        {/* Live Data */}
        {liveData ? (
          <View style={styles.liveSmallCard}>
            <Text style={styles.liveSmallTitle}> Live Soil Data </Text>
            <Text style={styles.liveSmallText}>
              🌡 {liveData.temperature}°C | 💧 pH: {liveData.ph}
            </Text>
            <Text style={styles.liveSmallText}>
              🌿 N: {liveData.nitrogen} | P: {liveData.phosphorus} | K:{" "}
              {liveData.potassium}
            </Text>
            <Text style={styles.liveSmallTime}>
              ⏱{" "}
              {new Date(liveData.timestamp).toLocaleTimeString([], {
                hour: "2-digit",
                minute: "2-digit",
                second: "2-digit",
              })}
            </Text>
          </View>
        ) : (
          <Text style={styles.waitingText}>Waiting for real-time data...</Text>
        )}

        <View style={styles.legendContainer}>
          <Ionicons name="information-circle-outline" size={20} color="#4A6B3E" />
          <Text style={styles.legendText}>
            Tap a date to view its summary.
          </Text>
        </View>

        {/* MODAL */}
        <Modal transparent visible={modalVisible} animationType="fade">
          <View style={styles.modalOverlay}>
            <View style={styles.modalBox}>
              <Ionicons name="alert-circle-outline" size={40} color="#4A6B3E" />
              <Text style={styles.modalTitle}>{modalTitle}</Text>
              <Text style={styles.modalMessage}>{modalMessage}</Text>
              <TouchableOpacity
                style={styles.modalButton}
                onPress={() => setModalVisible(false)}
              >
                <Text style={styles.modalButtonText}>Okay</Text>
              </TouchableOpacity>
            </View>
          </View>
        </Modal>
      </ScrollView>
    );
  }

  const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: "#E6F9D5" },
    header: {
      flexDirection: "row",
      alignItems: "center",
      paddingHorizontal: 16,
      paddingTop: 60,
      paddingBottom: 20,
      justifyContent: "space-between",
    },
    backButton: {
      width: 36,
      height: 36,
      borderRadius: 18,
      backgroundColor: "#4A6B3E",
      justifyContent: "center",
      alignItems: "center",
    },
    headerText: {
      fontSize: 18,
      fontWeight: "700",
      color: "#4A6B3E",
      textAlign: "center",
      flex: 1,
    },
    logo: { width: 32, height: 32 },
    calendarCard: {
      margin: 20,
      borderRadius: 12,
      backgroundColor: "#fff",
      elevation: 8,
      padding: 5,
    },
    liveSmallCard: {
      marginHorizontal: 20,
      backgroundColor: "#D9F8D3",
      borderRadius: 10,
      padding: 12,
      elevation: 6,
      marginBottom: 20,
      alignItems: "center",
    },
    liveSmallTitle: {
      fontSize: 15,
      fontWeight: "700",
      color: "#2E7D32",
      textAlign: "center",
      marginBottom: 4,
    },
    liveSmallText: { fontSize: 13, color: "#333", textAlign: "center" },
    liveSmallTime: { fontSize: 11, color: "#666", marginTop: 4, textAlign: "center" },
    waitingText: { textAlign: "center", color: "#666", marginVertical: 20 },
    legendContainer: {
      flexDirection: "row",
      alignItems: "center",
      marginHorizontal: 20,
      padding: 12,
      backgroundColor: "#E8F5E9",
      borderRadius: 10,
      marginBottom: 40,
    },
    legendText: { marginLeft: 10, color: "#4A6B3E", fontSize: 14, flex: 1 },
    modalOverlay: {
      flex: 1,
      backgroundColor: "rgba(0,0,0,0.35)",
      justifyContent: "center",
      alignItems: "center",
    },
    modalBox: {
      width: "80%",
      backgroundColor: "#fff",
      borderRadius: 16,
      alignItems: "center",
      paddingVertical: 25,
      paddingHorizontal: 20,
    },
    modalTitle: {
      fontSize: 18,
      fontWeight: "700",
      color: "#4A6B3E",
      marginTop: 10,
      textAlign: "center",
    },
    modalMessage: {
      fontSize: 14,
      color: "#333",
      marginVertical: 10,
      textAlign: "center",
    },
    modalButton: {
      backgroundColor: "#4A6B3E",
      borderRadius: 8,
      paddingHorizontal: 25,
      paddingVertical: 8,
      marginTop: 10,
    },
    modalButtonText: { color: "#fff", fontWeight: "600", fontSize: 14 },
  });
