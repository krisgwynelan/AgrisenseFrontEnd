// Login.js
import React, { useState, useEffect, useRef } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
  KeyboardAvoidingView,
  Platform,
  Keyboard,
  Animated,
  Alert,
  ActivityIndicator,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { SafeAreaView } from "react-native-safe-area-context";
import * as NavigationBar from "expo-navigation-bar";

const API_BASE = "http://10.62.214.51:8000/api";

export default function Login({ navigation }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const translateY = useRef(new Animated.Value(0)).current;
  const headerAnim = useRef(new Animated.Value(0)).current;
  const formAnim = useRef(new Animated.Value(0)).current;

  const handleLogin = async () => {
    if (!username.trim() || !password.trim()) {
      Alert.alert("Missing Fields", "Please enter both username and password.");
      return;
    }

    setLoading(true);
    try {
      const response = await fetch(`${API_BASE}/login/`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username: username.trim(), password }),
      });

      const data = await response.json();

      if (response.ok) {
        const token = data.access_token || data.token || data.access || null;
        if (!token) {
          Alert.alert("Login Error", "No token returned from server.");
          return;
        }
        await AsyncStorage.setItem("userToken", token);
        await AsyncStorage.setItem("user", JSON.stringify(data));
        navigation.replace("Home", { user: data, token });
      } else {
        Alert.alert("Login Failed", data.detail || "Invalid credentials.");
      }
    } catch (err) {
      Alert.alert("Error", "Failed to connect to the server.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    // Show Android navigation bar
    NavigationBar.setVisibilityAsync("visible");
    NavigationBar.setBehaviorAsync("overlay-swipe");

    Animated.stagger(200, [
      Animated.timing(headerAnim, {
        toValue: 1,
        duration: 500,
        useNativeDriver: true,
      }),
      Animated.timing(formAnim, {
        toValue: 1,
        duration: 500,
        useNativeDriver: true,
      }),
    ]).start();

    const show = Keyboard.addListener("keyboardDidShow", () =>
      Animated.timing(translateY, {
        toValue: -80,
        duration: 300,
        useNativeDriver: true,
      }).start()
    );

    const hide = Keyboard.addListener("keyboardDidHide", () =>
      Animated.timing(translateY, {
        toValue: 0,
        duration: 300,
        useNativeDriver: true,
      }).start()
    );

    return () => {
      show.remove();
      hide.remove();
    };
  }, []);

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#E3FFCE" />

      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
      >
        <Animated.View style={[styles.contentWrapper, { transform: [{ translateY }] }]}>
          {/* Header */}
          <Animated.View style={[styles.header, { opacity: headerAnim }]}>
            <TouchableOpacity
              style={styles.backButton}
              onPress={() => navigation.navigate("Option")}
            >
              <Ionicons name="arrow-back" size={24} color="#FFFFFF" />
            </TouchableOpacity>

            <Text style={styles.headerText}>
              Grow stronger roots, harvest brighter futures
            </Text>
            <Text style={styles.headerSubText}>
              Connects past action to future benefit, highlights insights
            </Text>
          </Animated.View>

          {/* Form */}
          <Animated.View style={[styles.formContainer, { opacity: formAnim }]}>
            <Text style={styles.title}>Welcome Back!</Text>
            <Text style={styles.subtitle}>Sign in to AgriSense</Text>

            {/* Username */}
            <View style={styles.inputContainer}>
              <Ionicons
                name="person-outline"
                size={20}
                color="#8B8B8B"
                style={styles.inputIcon}
              />
              <TextInput
                style={[styles.input, styles.inputWithIcon]}
                placeholder="Username"
                placeholderTextColor="#8B8B8B"
                value={username}
                onChangeText={setUsername}
              />
            </View>

            {/* Password */}
            <View style={styles.inputContainer}>
              <Ionicons
                name="lock-closed-outline"
                size={20}
                color="#8B8B8B"
                style={styles.inputIcon}
              />
              <TextInput
                style={[styles.input, styles.inputWithIcon]}
                placeholder="Password"
                secureTextEntry={!showPassword}
                placeholderTextColor="#8B8B8B"
                value={password}
                onChangeText={setPassword}
              />
              <TouchableOpacity
                style={styles.passwordToggle}
                onPress={() => setShowPassword(!showPassword)}
              >
                <Ionicons
                  name={showPassword ? "eye-off-outline" : "eye-outline"}
                  size={22}
                  color="#8B8B8B"
                />
              </TouchableOpacity>
            </View>

            <TouchableOpacity onPress={() => navigation.navigate("ForgotPassword")}>
              <Text style={styles.forgotPasswordText}>Forgot Password?</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.loginButton}
              onPress={handleLogin}
              disabled={loading}
            >
              {loading ? (
                <ActivityIndicator color="#4A6B3E" />
              ) : (
                <Text style={styles.loginButtonText}>Login</Text>
              )}
            </TouchableOpacity>
          </Animated.View>
        </Animated.View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#E3FFCE" },
  contentWrapper: { flex: 1 },
  header: { paddingHorizontal: 20, paddingTop: 50 },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "#4A6B3E",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 15,
  },
  headerText: {
    fontSize: 26,
    fontWeight: "700",
    color: "#4A6B4A",
    lineHeight: 32,
    top: 30,
  },
  headerSubText: {
    fontSize: 14,
    color: "#4A6B4A",
    top: 40,
    opacity: 0.8,
  },
  formContainer: {
    backgroundColor: "#4A6B3E",
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 30,
    marginTop: 155,
  },
  title: {
    fontSize: 24,
    fontWeight: "700",
    color: "#FFFFFF",
    textAlign: "center",
    marginBottom: 5,
  },
  subtitle: {
    fontSize: 14,
    color: "#FFFFFF",
    textAlign: "center",
    marginBottom: 15,
    opacity: 0.9,
  },
  inputContainer: { position: "relative", marginBottom: 14 },
  input: {
    backgroundColor: "#FFFFFF",
    borderRadius: 25,
    paddingHorizontal: 20,
    paddingVertical: 12,
    fontSize: 16,
    color: "#333333",
  },
  inputWithIcon: { paddingLeft: 50, paddingRight: 45 },
  inputIcon: {
    position: "absolute",
    left: 18,
    top: "50%",
    transform: [{ translateY: -10 }],
    zIndex: 20,
  },
  passwordToggle: {
    position: "absolute",
    right: 18,
    top: "50%",
    transform: [{ translateY: -10 }],
    zIndex: 20,
  },
  forgotPasswordText: {
    color: "#CDE5CD",
    fontSize: 13,
    textAlign: "right",
    textDecorationLine: "underline",
  },
  loginButton: {
    backgroundColor: "#CEE688",
    borderRadius: 25,
    paddingVertical: 14,
    marginTop: 15,
    alignItems: "center",
  },
  loginButtonText: {
    fontSize: 16,
    fontWeight: "600",
    color: "#4A6B4A",
  },
});
