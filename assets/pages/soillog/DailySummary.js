import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ActivityIndicator,
  TouchableOpacity,
  ScrollView,
  Image,
  SafeAreaView,
  Dimensions,
} from "react-native";
import { useRoute, useNavigation } from "@react-navigation/native";
import { Ionicons } from "@expo/vector-icons";
import AsyncStorage from "@react-native-async-storage/async-storage";
import * as Progress from "react-native-progress";
import { LineChart } from "react-native-chart-kit";

const screenWidth = Dimensions.get("window").width;

export default function DailySummary() {
  const route = useRoute();
  const navigation = useNavigation();
  const { selectedDate } = route.params;

  const [summaryData, setSummaryData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchSummary = async () => {
    try {
      setLoading(true);
      setError(null);
      const token = await AsyncStorage.getItem("userToken");
      if (!token) throw new Error("Missing token. Please log in again.");

      const response = await fetch(
        `http://172.22.102.217:8000/api/soil-summary/?date=${selectedDate}`,
        {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (!response.ok) throw new Error(`Server error: ${response.status}`);

      const result = await response.json();
      if (result.data && result.data.length > 0) {
        setSummaryData(result.data[result.data.length - 1]);
      } else {
        setError("No summary data found for this date.");
      }
    } catch (err) {
      console.error("Fetch Error:", err);
      setError("Failed to fetch summary data.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSummary();
  }, [selectedDate]);

  const getColor = (key, value) => {
    switch (key) {
      case "temperature":
        if (value < 20 || value > 35) return "#FF4C4C";
        if (value < 22 || value > 33) return "#FFB84C";
        return "#4CAF50";
      case "ph":
        if (value < 5.5 || value > 7.5) return "#FF4C4C";
        if (value < 5.8 || value > 7.2) return "#FFB84C";
        return "#4CAF50";
      case "nitrogen":
        if (value < 10 || value > 50) return "#FF4C4C";
        if (value < 15 || value > 45) return "#FFB84C";
        return "#4CAF50";
      case "phosphorus":
        if (value < 5 || value > 25) return "#FF4C4C";
        if (value < 6 || value > 22) return "#FFB84C";
        return "#4CAF50";
      case "potassium":
        if (value < 80 || value > 250) return "#FF4C4C";
        if (value < 90 || value > 230) return "#FFB84C";
        return "#4CAF50";
      default:
        return "#4CAF50";
    }
  };

  const getPercentage = (value, min, max) => {
    if (value < min) return 0;
    if (value > max) return 100;
    return ((value - min) / (max - min)) * 100;
  };

  const calculateOverallScore = () => {
    if (!summaryData) return 0;
    const metrics = [
      { key: "temperature", min: 20, max: 35 },
      { key: "ph", min: 5.5, max: 7.5 },
      { key: "nitrogen", min: 10, max: 50 },
      { key: "phosphorus", min: 5, max: 25 },
      { key: "potassium", min: 80, max: 250 },
    ];

    let totalScore = 0;
    metrics.forEach((item) => {
      const value = summaryData[item.key];
      if (value < item.min || value > item.max) totalScore += 0;
      else if (
        value < item.min + (item.max - item.min) * 0.2 ||
        value > item.max - (item.max - item.min) * 0.2
      )
        totalScore += 50;
      else totalScore += 100;
    });

    return (totalScore / metrics.length).toFixed(0);
  };

  const overallScore = calculateOverallScore();
  const overallColor =
    overallScore >= 80 ? "#4CAF50" : overallScore >= 50 ? "#FFB84C" : "#FF4C4C";

  const chartData =
    summaryData && {
      labels: ["Temp", "pH", "N", "P", "K"],
      datasets: [
        {
          data: [
            summaryData.temperature,
            summaryData.ph,
            summaryData.nitrogen,
            summaryData.phosphorus,
            summaryData.potassium,
          ],
          color: () => "#4A6B3E",
          strokeWidth: 2,
        },
      ],
    };

  const dotColors = summaryData
    ? [
        getColor("temperature", summaryData.temperature),
        getColor("ph", summaryData.ph),
        getColor("nitrogen", summaryData.nitrogen),
        getColor("phosphorus", summaryData.phosphorus),
        getColor("potassium", summaryData.potassium),
      ]
    : [];

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={{ paddingBottom: 100 }}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Ionicons name="arrow-back" size={24} color="#fff" />
          </TouchableOpacity>
          <Text style={styles.headerText}>Daily Summary</Text>
          <Image source={require("../../images/logo.png")} style={styles.logo} />
        </View>

        {/* Date */}
        <View style={styles.dateCard}>
          <Text style={styles.dateLabel}>📅 Date:</Text>
          <Text style={styles.dateText}>{selectedDate}</Text>
        </View>

        {/* Loading / Error */}
        {loading ? (
          <View style={styles.center}>
            <ActivityIndicator size="large" color="#4A6B3E" />
            <Text style={{ color: "#4A6B3E", marginTop: 8 }}>
              Loading summary...
            </Text>
          </View>
        ) : error ? (
          <View style={styles.center}>
            <Text style={{ color: "red", textAlign: "center" }}>{error}</Text>
          </View>
        ) : (
          summaryData && (
            <View style={styles.summaryCard}>
              {/* Soil Health Score */}
              <View style={{ alignItems: "center", marginBottom: 20 }}>
                <Text style={styles.soilHealthLabel}>🌿 Soil Health Score</Text>
                <Text style={[styles.soilHealthValue, { color: overallColor }]}>
                  {overallScore}% Healthy
                </Text>
                <Progress.Bar
                  progress={overallScore / 100}
                  width={200}
                  height={12}
                  borderRadius={10}
                  color={overallColor}
                  unfilledColor="#E0E0E0"
                  style={{ marginTop: 8 }}
                />
              </View>

              {/* Metric bars */}
              {[
                { key: "temperature", label: "Temperature (°C)", min: 20, max: 35 },
                { key: "ph", label: "pH Level", min: 5.5, max: 7.5 },
                { key: "nitrogen", label: "Nitrogen (N)", min: 10, max: 50 },
                { key: "phosphorus", label: "Phosphorus (P)", min: 5, max: 25 },
                { key: "potassium", label: "Potassium (K)", min: 80, max: 250 },
              ].map((item, i) => {
                const value = summaryData[item.key];
                const percent = getPercentage(value, item.min, item.max);
                const color = getColor(item.key, value);
                return (
                  <View key={i} style={styles.metricCard}>
                    <View style={styles.metricHeader}>
                      <Text style={styles.metricLabel}>{item.label}</Text>
                      <Text style={[styles.metricValue, { color }]}>
                        {value} ({percent.toFixed(0)}%)
                      </Text>
                    </View>
                    <Progress.Bar
                      progress={percent / 100}
                      width={null}
                      height={10}
                      borderRadius={10}
                      color={color}
                      unfilledColor="#E0E0E0"
                    />
                  </View>
                );
              })}

              {/* Dynamic Graph */}
              <Text style={styles.graphTitle}>📈 Summary Graph</Text>
              <View style={styles.chartContainer}>
                <LineChart
                  data={chartData}
                  width={screenWidth - 50}
                  height={230}
                  yAxisLabel=""
                  chartConfig={{
                    backgroundGradientFrom: "#E8F5E9",
                    backgroundGradientTo: "#C8E6C9",
                    decimalPlaces: 1,
                    color: (opacity = 1) => `rgba(0, 0, 0, ${opacity})`,
                    labelColor: (opacity = 1) => `rgba(0, 0, 0, ${opacity})`,
                    propsForDots: {
                      r: "6",
                      strokeWidth: "2",
                      stroke: "#333",
                    },
                  }}
                  bezier
                  withOuterLines={false}
                  withInnerLines={false}
                  style={styles.chartStyle}
                  renderDotContent={({ x, y, index }) => (
                    <View
                      key={index}
                      style={{
                        position: "absolute",
                        top: y - 5,
                        left: x - 5,
                        width: 10,
                        height: 10,
                        borderRadius: 5,
                        backgroundColor: dotColors[index],
                      }}
                    />
                  )}
                />
              </View>
            </View>
          )
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#E8F5E9" },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: "#4A6B3E",
    padding: 16,
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
  },
  headerText: { fontSize: 18, fontWeight: "700", color: "#fff" },
  logo: { width: 32, height: 32 },
  dateCard: {
    backgroundColor: "#fff",
    margin: 20,
    borderRadius: 12,
    padding: 12,
    elevation: 6,
  },
  dateLabel: { fontWeight: "bold", fontSize: 14, color: "#4A6B3E" },
  dateText: { fontSize: 16, color: "#333", marginTop: 3 },
  center: { alignItems: "center", justifyContent: "center", marginTop: 30 },
  summaryCard: {
    backgroundColor: "#fff",
    marginHorizontal: 20,
    borderRadius: 16,
    padding: 18,
    elevation: 10,
    marginBottom: 40,
  },
  soilHealthLabel: { fontSize: 16, fontWeight: "700", color: "#4A6B3E" },
  soilHealthValue: { fontSize: 24, fontWeight: "800" },
  metricCard: { marginBottom: 16 },
  metricHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 6,
  },
  metricLabel: { fontSize: 14, color: "#333", fontWeight: "500" },
  metricValue: { fontSize: 14, fontWeight: "700" },
  graphTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: "#4A6B3E",
    marginTop: 25,
    textAlign: "center",
  },
  chartContainer: {
    alignItems: "center",
    backgroundColor: "#E8F5E9",
    borderRadius: 15,
    marginTop: 10,
    paddingVertical: 10,
  },
  chartStyle: {
    borderRadius: 15,
  },
});
