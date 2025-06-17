import React, { useEffect, useRef, useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Alert,
  Animated,
} from 'react-native';
import * as LocalAuthentication from 'expo-local-authentication';
import { LinearGradient } from 'expo-linear-gradient';

const HeartRateScreen = () => {
  const [heartRate, setHeartRate] = useState(null);
  const [authStatus, setAuthStatus] = useState(false);
  const scaleAnim = useRef(new Animated.Value(1)).current;

  const scanHeartRate = async () => {
    const hasHardware = await LocalAuthentication.hasHardwareAsync();
    const supported = await LocalAuthentication.supportedAuthenticationTypesAsync();
    const isEnrolled = await LocalAuthentication.isEnrolledAsync();

    if (!hasHardware || supported.length === 0 || !isEnrolled) {
      return Alert.alert("Biometric auth not supported or set up on this device.");
    }

    const result = await LocalAuthentication.authenticateAsync({
      promptMessage: 'Scan your fingerprint to check heart rate',
      fallbackLabel: 'Enter Passcode',
    });

    if (result.success) {
      setAuthStatus(true);
      const mockRate = 50 + Math.floor(Math.random() * 70); // 50–120 bpm
      setHeartRate(mockRate);
    } else {
      Alert.alert("Authentication failed.");
    }
  };

  useEffect(() => {
    if (authStatus && heartRate) {
      Animated.loop(
        Animated.sequence([
          Animated.timing(scaleAnim, {
            toValue: 1.3,
            duration: 400,
            useNativeDriver: true,
          }),
          Animated.timing(scaleAnim, {
            toValue: 1,
            duration: 400,
            useNativeDriver: true,
          }),
        ])
      ).start();
    }
  }, [authStatus, heartRate]);

  const getHealthTip = (bpm) => {
    if (bpm < 60) {
      return "⚠️ Your heart rate is quite low. If you feel dizzy or weak, consult a doctor.";
    } else if (bpm <= 100) {
      return "✅ Your heart rate is normal. Keep up the healthy lifestyle!";
    } else {
      return "🔥 Your heart rate is elevated. Take rest and stay hydrated.";
    }
  };

  return (
    <LinearGradient colors={['#fbc2eb', '#a6c1ee']} style={styles.gradient}>
      <View style={styles.container}>
        <Text style={styles.title}>💓 Heart Rate Monitor</Text>

        <TouchableOpacity style={styles.scanBtn} onPress={scanHeartRate}>
          <Text style={styles.scanBtnText}>🔍 Scan Heart Rate</Text>
        </TouchableOpacity>

        {authStatus && heartRate && (
          <View style={styles.card}>
            <Animated.Text style={[styles.heartEmoji, { transform: [{ scale: scaleAnim }] }]}>
              ❤️
            </Animated.Text>
            <Text style={styles.bpm}>{heartRate} bpm</Text>
            <Text style={styles.tip}>{getHealthTip(heartRate)}</Text>
          </View>
        )}
      </View>
    </LinearGradient>
  );
};

export default HeartRateScreen;

const styles = StyleSheet.create({
  gradient: {
    flex: 1,
  },
  container: {
    flex: 1,
    padding: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    fontSize: 30,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 30,
    textShadowColor: '#00000040',
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 4,
  },
  scanBtn: {
    backgroundColor: '#ff69b4',
    paddingVertical: 14,
    paddingHorizontal: 30,
    borderRadius: 30,
    shadowColor: '#ff69b4',
    shadowOpacity: 0.3,
    shadowOffset: { width: 0, height: 6 },
    shadowRadius: 10,
    elevation: 6,
  },
  scanBtnText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
  },
  card: {
    backgroundColor: '#ffffffcc',
    marginTop: 40,
    padding: 30,
    borderRadius: 20,
    alignItems: 'center',
    width: '90%',
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 5 },
    shadowRadius: 10,
    elevation: 5,
  },
  heartEmoji: {
    fontSize: 60,
    marginBottom: 10,
  },
  bpm: {
    fontSize: 36,
    fontWeight: 'bold',
    color: '#ff69b4',
    marginBottom: 12,
  },
  tip: {
    fontSize: 16,
    color: '#555',
    textAlign: 'center',
  },
});
