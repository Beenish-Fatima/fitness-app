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
    id: 'beginner1',
    title: 'Wall Push-Ups',
    level: 'Beginner',
    videoId: '5NPvv40gd3Q',
    reps: '3 sets of 12 reps',
  },
  {
    id: 'beginner2',
    title: 'Incline Push-Ups',
    level: 'Beginner',
    videoId: 'cfns5VDVVvk',
    reps: '3 sets of 10 reps',
  },
  {
    id: 'intermediate1',
    title: 'Standard Push-Ups',
    level: 'Intermediate',
    videoId: 'IODxDxX7oi4',
    reps: '4 sets of 15 reps',
  },
  {
    id: 'intermediate2',
    title: 'Dumbbell Chest Press',
    level: 'Intermediate',
    videoId: 'VmB1G1K7v94',
    reps: '4 sets of 10 reps',
  },
  {
    id: 'advanced1',
    title: 'Decline Push-Ups',
    level: 'Advanced',
    videoId: 'XsE3Sf86msM',
    reps: '4 sets of 15 reps',
  },
  {
    id: 'advanced2',
    title: 'Clap Push-Ups',
    level: 'Advanced',
    videoId: 'ax19mD4LQ98',
    reps: '3 sets of 8 reps',
  },
];

const ChestScreen = () => {
  const [done, setDone] = useState({});

  useEffect(() => {
    const loadDone = async () => {
      const saved = await AsyncStorage.getItem('chestProgress');
      if (saved) setDone(JSON.parse(saved));
    };
    loadDone();
  }, []);

  const toggleDone = async (id) => {
    const updated = { ...done, [id]: !done[id] };
    setDone(updated);
    await AsyncStorage.setItem('chestProgress', JSON.stringify(updated));
  };

  return (
    <LinearGradient colors={['#fbc2eb', '#a6c1ee']} style={styles.gradient}>
      <ScrollView contentContainerStyle={styles.scrollContainer}>
        <Text style={styles.heading}>💪 Chest Workouts</Text>

        {['Beginner', 'Intermediate', 'Advanced'].map((level) => (
          <View key={level} style={styles.levelSection}>
            <View style={styles.levelHeader}>
              <Ionicons name="barbell-outline" size={20} color="#fff" />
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

export default ChestScreen;

const styles = StyleSheet.create({
  gradient: {
    flex: 1,
  },
  scrollContainer: {
    padding: 20,
    paddingBottom: 50,
  },
  heading: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#fff',
    textAlign: 'center',
    marginBottom: 20,
    textShadowColor: '#00000040',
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
    width: width - 72, // ensures responsiveness inside padding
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
