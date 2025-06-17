import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, Platform } from 'react-native';
import { Pedometer } from 'expo-sensors';
import * as Permissions from 'expo-permissions';
import * as Device from 'expo-device';
import { LinearGradient } from 'expo-linear-gradient';

const StepCounterScreen = () => {
  const [isPedometerAvailable, setIsPedometerAvailable] = useState('Checking...');
  const [pastStepCount, setPastStepCount] = useState(0);
  const [currentStepCount, setCurrentStepCount] = useState(0);

  useEffect(() => {
    const subscribe = async () => {
      if (Platform.OS === 'android' && Device.osVersion >= '10') {
        const { status } = await Permissions.askAsync(Permissions.MOTION);
        if (status !== 'granted') {
          setIsPedometerAvailable('Permission not granted');
          return;
        }
      }

      Pedometer.isAvailableAsync()
        .then((result) => setIsPedometerAvailable(result ? 'Available ✅' : 'Not Available ❌'))
        .catch(() => setIsPedometerAvailable('Error ❗'));

      const end = new Date();
      const start = new Date();
      start.setDate(end.getDate() - 1);

      Pedometer.getStepCountAsync(start, end)
        .then((result) => setPastStepCount(result.steps))
        .catch(() => setPastStepCount('N/A'));

      const subscription = Pedometer.watchStepCount((result) => {
        setCurrentStepCount(result.steps);
      });

      return () => {
        subscription && subscription.remove();
      };
    };

    subscribe();
  }, []);

  return (
    <LinearGradient colors={['#fbc2eb', '#a6c1ee']} style={styles.gradient}>
      <View style={styles.container}>
        <Text style={styles.title}>🚶 Step Tracker</Text>

        <View style={styles.card}>
          <Text style={styles.label}>Pedometer Status:</Text>
          <Text style={styles.value}>{isPedometerAvailable}</Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.label}>Steps in Last 24 Hours:</Text>
          <Text style={styles.value}>{pastStepCount}</Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.label}>Live Step Count:</Text>
          <Text style={styles.liveValue}>{currentStepCount}</Text>
        </View>
      </View>
    </LinearGradient>
  );
};

export default StepCounterScreen;

const styles = StyleSheet.create({
  gradient: {
    flex: 1,
  },
  container: {
    flex: 1,
    padding: 20,
    justifyContent: 'center',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#fff',
    textAlign: 'center',
    marginBottom: 30,
    textShadowColor: '#00000044',
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 4,
  },
  card: {
    backgroundColor: '#ffffffdd',
    padding: 20,
    marginVertical: 10,
    borderRadius: 16,
    shadowColor: '#000',
    shadowOpacity: 0.15,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 8,
    elevation: 5,
  },
  label: {
    fontSize: 16,
    color: '#666',
    marginBottom: 6,
    fontWeight: '500',
  },
  value: {
    fontSize: 22,
    color: '#34495e',
    fontWeight: '600',
  },
  liveValue: {
    fontSize: 30,
    fontWeight: 'bold',
    color: '#ff69b4',
  },
});
