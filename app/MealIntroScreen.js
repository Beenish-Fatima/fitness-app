import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  ScrollView,
} from 'react-native';
import { Picker } from '@react-native-picker/picker';
import { useRouter } from 'expo-router';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { LinearGradient } from 'expo-linear-gradient';

const MealIntroScreen = () => {
  const router = useRouter();

  const [goal, setGoal] = useState('');
  const [calories, setCalories] = useState('');
  const [diet, setDiet] = useState('');

  useEffect(() => {
    if (goal === 'Weight Loss') setCalories('1500');
    else if (goal === 'Maintenance') setCalories('2200');
    else if (goal === 'Weight Gain') setCalories('2800');
  }, [goal]);

  const handleGenerate = () => {
    if (!goal || !calories) {
      Alert.alert('Missing Fields', 'Please select a goal and enter calories.');
      return;
    }

    router.push({
      pathname: '/MealPlannerScreen',
      params: { goal, calories, diet, fromSaved: 'false' },
    });
  };

  const handleLoadLastPlan = async () => {
    try {
      const saved = await AsyncStorage.getItem('lastFullMealPlan');
      if (saved) {
        const data = JSON.parse(saved);
        router.push({
          pathname: '/MealPlannerScreen',
          params: {
            fromSaved: 'true',
            plan: JSON.stringify(data.plan),
            goal: data.goal,
            calories: data.calories,
            diet: data.diet,
          },
        });
      } else {
        Alert.alert('No Plan Found', 'You have not generated a meal plan yet.');
      }
    } catch (e) {
      console.log('Error loading last plan:', e);
    }
  };

  return (
    <LinearGradient
      colors={['#ff9a9e', '#fad0c4']}
      style={{ flex: 1 }}
    >
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.title}>🍽 Let's Personalize Your Meal Plan</Text>
        <Text style={styles.subtitle}>Tell us a bit about your goals</Text>

        <View style={styles.card}>
          <Text style={styles.label}>🎯 Your Goal</Text>
          <View style={styles.pickerWrapper}>
            <Picker
              selectedValue={goal}
              onValueChange={(value) => setGoal(value)}
              style={styles.picker}
            >
              <Picker.Item label="Select goal..." value="" />
              <Picker.Item label="Weight Loss" value="Weight Loss" />
              <Picker.Item label="Maintenance" value="Maintenance" />
              <Picker.Item label="Weight Gain" value="Weight Gain" />
            </Picker>
          </View>

          <Text style={styles.label}>🔥 Target Calories</Text>
          <TextInput
            value={calories}
            onChangeText={setCalories}
            keyboardType="numeric"
            placeholder="Enter calories (e.g. 2200)"
            style={styles.input}
          />

          <Text style={styles.label}>🥗 Dietary Preference</Text>
          <View style={styles.pickerWrapper}>
            <Picker
              selectedValue={diet}
              onValueChange={(value) => setDiet(value)}
              style={styles.picker}
            >
              <Picker.Item label="None" value="" />
              <Picker.Item label="Vegetarian" value="vegetarian" />
              <Picker.Item label="Vegan" value="vegan" />
              <Picker.Item label="Keto" value="keto" />
              <Picker.Item label="High Protein" value="high-protein" />
            </Picker>
          </View>

          <TouchableOpacity style={styles.button} onPress={handleGenerate}>
            <LinearGradient
              colors={['#a18cd1', '#fbc2eb']}
              style={styles.buttonGradient}
            >
              <Text style={styles.buttonText}>Generate Meal Plan</Text>
            </LinearGradient>
          </TouchableOpacity>

          <TouchableOpacity onPress={handleLoadLastPlan}>
            <LinearGradient
              colors={['#667eea', '#764ba2']}
              style={[styles.buttonGradient, { marginTop: 10 }]}
            >
              <Text style={styles.buttonText}>My Meal</Text>
            </LinearGradient>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </LinearGradient>
  );
};

export default MealIntroScreen;

const styles = StyleSheet.create({
  container: {
    padding: 20,
    paddingTop: 60,
    paddingBottom: 40,
    flexGrow: 1,
    justifyContent: 'center',
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#fff',
    textAlign: 'center',
    marginBottom: 6,
    textShadowColor: '#00000044',
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 4,
  },
  subtitle: {
    fontSize: 16,
    textAlign: 'center',
    color: '#f3f3f3',
    marginBottom: 24,
  },
  card: {
    backgroundColor: '#ffffffcc',
    borderRadius: 16,
    padding: 20,
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.2,
    shadowRadius: 5,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 6,
    color: '#333',
  },
  pickerWrapper: {
    backgroundColor: '#f2f2f2',
    borderRadius: 10,
    marginBottom: 16,
    overflow: 'hidden',
  },
  picker: {
    height: 50,
    width: '100%',
    color: '#333',
  },
  input: {
    backgroundColor: '#f2f2f2',
    padding: 12,
    borderRadius: 10,
    fontSize: 16,
    marginBottom: 16,
  },
  buttonGradient: {
    borderRadius: 10,
    paddingVertical: 14,
    alignItems: 'center',
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
