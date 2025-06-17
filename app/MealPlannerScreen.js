import React, { useEffect, useState } from 'react';
import {
  View, Text, ScrollView, StyleSheet, Image,
  TouchableOpacity, Modal, Pressable, Alert
} from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { WebView } from 'react-native-webview';
import AsyncStorage from '@react-native-async-storage/async-storage';

const daysOfWeek = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
const timeSlots = ['Breakfast', 'Lunch', 'Dinner'];

const isStrictlyVegetarianMeal = (meal) => {
  const nonVegKeywords = [
    'chicken', 'beef', 'pork', 'lamb', 'fish', 'seafood', 'bacon', 'turkey', 'duck',
    'anchovy', 'crab', 'shrimp', 'salmon', 'meat', 'ham', 'oyster', 'mutton',
    'clam', 'tuna', 'octopus', 'squid',
  ];
  for (let i = 1; i <= 20; i++) {
    const ingredient = meal[`strIngredient${i}`];
    if (ingredient && nonVegKeywords.some(word => ingredient.toLowerCase().includes(word))) {
      return false;
    }
  }
  return true;
};

const MealPlanScreen = () => {
  const { goal, calories, diet, fromSaved, plan } = useLocalSearchParams();
  const router = useRouter();

  const [meals, setMeals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedMeal, setSelectedMeal] = useState(null);
  const [showRecipe, setShowRecipe] = useState(false);
  const [showVideo, setShowVideo] = useState(false);

  const fetchRandomMeal = async () => {
    try {
      let attempts = 0;
      while (attempts < 20) {
        const res = await fetch('https://www.themealdb.com/api/json/v1/1/random.php');
        const json = await res.json();
        const meal = json.meals[0];

        if (diet === 'vegetarian' && !isStrictlyVegetarianMeal(meal)) {
          attempts++;
          continue;
        }

        return meal;
      }
      return null;
    } catch (error) {
      console.error('Fetch meal error:', error);
      return null;
    }
  };

  useEffect(() => {
    const generateWeeklyPlan = async () => {
      if (fromSaved === 'true' && plan) {
        setMeals(JSON.parse(plan));
        setLoading(false);
        return;
      }

      setLoading(true);
      const planData = [];

      for (let day of daysOfWeek) {
        const dayMeals = [];
        for (let mealTime of timeSlots) {
          const meal = await fetchRandomMeal();
          if (meal) {
            dayMeals.push({
              day,
              mealTime,
              mealName: meal.strMeal,
              category: meal.strCategory,
              area: meal.strArea,
              instructions: meal.strInstructions,
              thumb: meal.strMealThumb,
              youtube: meal.strYoutube,
              done: false,
            });
          }
        }
        planData.push({ day, meals: dayMeals });
      }

      setMeals(planData);
      setLoading(false);
    };

    generateWeeklyPlan();
  }, []);

  const handleMealPress = (meal) => {
    setSelectedMeal(meal);
    setShowRecipe(true);
  };

  const handleWatchVideo = () => {
    setShowRecipe(false);
    setShowVideo(true);
  };

  const markMealAsDone = (dayIndex, mealIndex) => {
    const updatedMeals = [...meals];
    updatedMeals[dayIndex].meals[mealIndex].done = true;
    setMeals(updatedMeals);
  };

  const handleAcceptPlan = async () => {
    try {
      await AsyncStorage.setItem(
        'lastFullMealPlan',
        JSON.stringify({ plan: meals, goal, calories, diet })
      );
      Alert.alert('Saved!', 'Your meal plan has been saved successfully.');
    } catch (error) {
      console.error('Error saving meal plan:', error);
      Alert.alert('Error', 'Could not save your meal plan.');
    }
  };

  if (loading) {
    return (
      <View style={styles.centered}>
        <Text>Loading your meal plan...</Text>
      </View>
    );
  }

  return (
    <View style={{ flex: 1 }}>
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.title}>Weekly Meal Plan</Text>
        <Text style={styles.subtitle}>
          Goal: {goal} | Target Calories: {calories} | Diet: {diet || 'None'}
        </Text>

        {meals.map((dayData, dayIndex) => (
          <View key={dayIndex} style={styles.daySection}>
            <Text style={styles.dayHeader}>{dayData.day}</Text>
            {dayData.meals.map((item, mealIndex) => (
              <View key={mealIndex} style={[styles.mealCard, item.done && styles.doneMeal]}>
                <TouchableOpacity style={{ flexDirection: 'row', alignItems: 'center', flex: 1 }} onPress={() => handleMealPress(item)}>
                  {item.thumb && <Image source={{ uri: item.thumb }} style={styles.mealImage} />}
                  <View style={styles.mealDetails}>
                    <Text style={styles.mealName}>{item.mealName}</Text>
                    <Text style={styles.mealMeta}>
                      Time: {item.mealTime} | Category: {item.category} | Area: {item.area}
                    </Text>
                  </View>
                </TouchableOpacity>
                {!item.done ? (
                  <Pressable style={styles.doneButton} onPress={() => markMealAsDone(dayIndex, mealIndex)}>
                    <Text style={styles.doneButtonText}>Mark as Done</Text>
                  </Pressable>
                ) : (
                  <Text style={styles.checkedText}>✅ Done</Text>
                )}
              </View>
            ))}
          </View>
        ))}
      </ScrollView>

      <TouchableOpacity style={styles.acceptButton} onPress={handleAcceptPlan}>
        <Text style={styles.acceptButtonText}>✅ Accept Meal Plan</Text>
      </TouchableOpacity>

      <Modal visible={showRecipe} animationType="slide" transparent onRequestClose={() => setShowRecipe(false)}>
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            {selectedMeal?.thumb && <Image source={{ uri: selectedMeal.thumb }} style={styles.modalImage} />}
            <Text style={styles.modalTitle}>{selectedMeal?.mealName}</Text>
            <ScrollView style={{ maxHeight: 250 }}>
              <Text>{selectedMeal?.instructions}</Text>
            </ScrollView>
            {selectedMeal?.youtube && (
              <Pressable style={styles.videoButton} onPress={handleWatchVideo}>
                <Text style={styles.videoButtonText}>Watch Video</Text>
              </Pressable>
            )}
            <Pressable style={styles.closeButton} onPress={() => setShowRecipe(false)}>
              <Text style={styles.closeButtonText}>Close</Text>
            </Pressable>
          </View>
        </View>
      </Modal>

      <Modal visible={showVideo} animationType="slide" onRequestClose={() => setShowVideo(false)}>
        <View style={{ flex: 1 }}>
          {selectedMeal?.youtube && (
            <WebView style={{ flex: 1 }} source={{ uri: selectedMeal.youtube.replace('watch?v=', 'embed/') }} />
          )}
          <Pressable style={styles.closeButton} onPress={() => setShowVideo(false)}>
            <Text style={styles.closeButtonText}>Close Video</Text>
          </Pressable>
        </View>
      </Modal>
    </View>
  );
};

export default MealPlanScreen;

const styles = StyleSheet.create({
  container: {
    padding: 16,
    paddingBottom: 100,
    backgroundColor: '#F9FAFB',
  },
  centered: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
    color: '#2c3e50',
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 15,
    textAlign: 'center',
    color: '#7f8c8d',
    marginBottom: 20,
  },
  daySection: {
    marginBottom: 24,
  },
  dayHeader: {
    fontSize: 22,
    fontWeight: 'bold',
    backgroundColor: '#e0ecf8',
    paddingVertical: 10,
    paddingHorizontal: 12,
    borderRadius: 12,
    color: '#2d98da',
    marginBottom: 12,
    textAlign: 'center',
  },
  mealCard: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    marginBottom: 14,
    flexDirection: 'column',
    padding: 14,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.07,
    shadowRadius: 6,
    elevation: 3,
  },
  mealImage: {
    width: 65,
    height: 65,
    borderRadius: 12,
    marginRight: 14,
  },
  mealDetails: {
    flex: 1,
  },
  mealName: {
    fontSize: 17,
    fontWeight: '600',
    color: '#2c3e50',
    marginBottom: 4,
  },
  mealMeta: {
    fontSize: 13,
    color: '#7f8c8d',
  },
  doneButton: {
    backgroundColor: '#2ecc71',
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 8,
    alignSelf: 'flex-start',
    marginTop: 8,
  },
  doneButtonText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 14,
  },
  checkedText: {
    marginTop: 8,
    color: '#27ae60',
    fontWeight: '600',
    fontSize: 14,
  },
  doneMeal: {
    opacity: 0.6,
  },
  modalOverlay: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.5)',
  },
  modalContent: {
    backgroundColor: '#fff',
    borderRadius: 18,
    padding: 20,
    width: '92%',
    maxHeight: '92%',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 6,
  },
  modalImage: {
    width: '100%',
    height: 220,
    borderRadius: 14,
    marginBottom: 14,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 12,
    textAlign: 'center',
    color: '#34495e',
  },
  closeButton: {
    marginTop: 18,
    backgroundColor: '#3498db',
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: 'center',
  },
  closeButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  videoButton: {
    marginTop: 12,
    backgroundColor: '#e74c3c',
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: 'center',
  },
  videoButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  acceptButton: {
    position: 'absolute',
    bottom: 14,
    left: 16,
    right: 16,
    backgroundColor: '#20bf6b',
    paddingVertical: 14,
    borderRadius: 14,
    alignItems: 'center',
  },
  acceptButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '700',
  },
});
