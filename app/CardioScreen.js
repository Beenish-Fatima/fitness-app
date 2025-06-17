import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { WebView } from 'react-native-webview';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';

const { width } = Dimensions.get('window');

const exercises = [
  {
    id: 'cardio1',
    title: 'Marching in Place',
    level: 'Beginner',
    videoId: 'Ac8M_Osjy6s',
    reps: '3 sets of 1 minute',
  },
  {
    id: 'cardio2',
    title: 'Jumping Jacks',
    level: 'Beginner',
    videoId: '2W4ZNSwoW_4',
    reps: '3 sets of 30 reps',
  },
  {
    id: 'cardio3',
    title: 'High Knees',
    level: 'Intermediate',
    videoId: 'OAJ_J3EZkdY',
    reps: '4 sets of 30 seconds',
  },
  {
    id: 'cardio4',
    title: 'Burpees',
    level: 'Intermediate',
    videoId: 'TU8QYVW0gDU',
    reps: '3 sets of 10 reps',
  },
  {
    id: 'cardio5',
    title: 'Mountain Climbers',
    level: 'Advanced',
    videoId: 'cnyTQDSE884',
    reps: '4 sets of 45 seconds',
  },
  {
    id: 'cardio6',
    title: 'Jump Squats',
    level: 'Advanced',
    videoId: 'U4s4mEQ5VqU',
    reps: '3 sets of 15 reps',
  },
];

const CardioScreen = () => {
  const [done, setDone] = useState({});

  useEffect(() => {
    const loadDone = async () => {
      const saved = await AsyncStorage.getItem('cardioProgress');
      if (saved) setDone(JSON.parse(saved));
    };
    loadDone();
  }, []);

  const toggleDone = async (id) => {
    const updated = { ...done, [id]: !done[id] };
    setDone(updated);
    await AsyncStorage.setItem('cardioProgress', JSON.stringify(updated));
  };

  return (
    <LinearGradient colors={['#fbc2eb', '#a6c1ee']} style={styles.gradient}>
      <ScrollView contentContainerStyle={styles.scrollContainer}>
        <Text style={styles.heading}>🏃‍♂️ Cardio Workout</Text>

        {['Beginner', 'Intermediate', 'Advanced'].map((level) => (
          <View key={level} style={styles.levelSection}>
            <View style={styles.levelHeader}>
              <Ionicons name="flame-outline" size={20} color="#fff" />
              <Text style={styles.level}>{level} Exercises</Text>
            </View>

            {exercises.filter((ex) => ex.level === level).map((ex) => (
              <View key={ex.id} style={styles.card}>
                <Text style={styles.title}>{ex.title}</Text>
                <Text style={styles.reps}>{ex.reps}</Text>

                <WebView
                  style={styles.webview}
                  source={{ uri: `https://www.youtube.com/embed/${ex.videoId}` }}
                  javaScriptEnabled={true}
                />

                <TouchableOpacity
                  style={styles.doneButton}
                  onPress={() => toggleDone(ex.id)}
                >
                  <Ionicons
                    name={done[ex.id] ? 'checkmark-circle' : 'ellipse-outline'}
                    size={24}
                    color={done[ex.id] ? '#27ae60' : '#7f8c8d'}
                  />
                  <Text style={styles.doneText}>
                    {done[ex.id] ? 'Marked as Done' : 'Mark as Done'}
                  </Text>
                </TouchableOpacity>
              </View>
            ))}
          </View>
        ))}
      </ScrollView>
    </LinearGradient>
  );
};

export default CardioScreen;

const styles = StyleSheet.create({
  gradient: {
    flex: 1,
  },
  scrollContainer: {
    padding: 20,
    paddingBottom: 40,
  },
  heading: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#fff',
    textAlign: 'center',
    marginBottom: 20,
    textShadowColor: '#00000030',
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 4,
  },
  levelSection: {
    marginBottom: 30,
  },
  levelHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
    gap: 6,
  },
  level: {
    fontSize: 20,
    fontWeight: '700',
    color: '#fff',
    marginLeft: 6,
  },
  card: {
    backgroundColor: '#ffffffdd',
    borderRadius: 14,
    padding: 16,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 6,
    elevation: 4,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#34495e',
    marginBottom: 4,
  },
  reps: {
    fontSize: 14,
    color: '#7f8c8d',
    marginBottom: 8,
  },
  webview: {
    height: 200,
    borderRadius: 12,
    overflow: 'hidden',
    marginBottom: 10,
    width: width - 72,
    alignSelf: 'center',
  },
  doneButton: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 6,
  },
  doneText: {
    marginLeft: 10,
    fontSize: 16,
    color: '#34495e',
    fontWeight: '500',
  },
});
