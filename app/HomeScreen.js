import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Image,
  ScrollView,
  RefreshControl,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { LinearGradient } from 'expo-linear-gradient';

const HomeScreen = () => {
  const navigation = useNavigation();
  const [refreshing, setRefreshing] = useState(false);

  const onRefresh = () => {
    setRefreshing(true);
    setTimeout(() => {
      setRefreshing(false);
    }, 1000);
  };

  return (
    <LinearGradient
      colors={['#e0f7fa', '#e1bee7']}
      style={styles.gradient}
    >
      <ScrollView
        contentContainerStyle={styles.container}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
      >
        <Image
          source={require('../assets/icons/fitness.png')}
          style={styles.headerIcon}
          resizeMode="contain"
        />
        <Text style={styles.title}>Fitness & Meal Planner</Text>
        <Text style={styles.subtitle}>Stay Healthy, Stay Fit!</Text>

        <View style={styles.iconRow}>
          <FeatureCard
            icon={require('../assets/icons/bmi.png')}
            label="Check BMI"
            onPress={() => navigation.navigate('BMIScreen')}
          />
          <FeatureCard
            icon={require('../assets/icons/meal.png')}
            label="Plan Meal"
            onPress={() => navigation.navigate('MealIntroScreen')}
          />
        </View>

        <View style={styles.iconRow}>
          <FeatureCard
            icon={require('../assets/icons/step.png')}
            label="Step Count"
            onPress={() => navigation.navigate('StepCounterScreen')}
          />
          <FeatureCard
            icon={require('../assets/icons/heart.png')}
            label="Heart Rate"
            onPress={() => navigation.navigate('HeartRateScreen')}
          />
        </View>

        <View style={styles.iconRow}>
          <FeatureCard
            icon={require('../assets/icons/workout.png')}
            label="Workouts"
            onPress={() => navigation.navigate('WorkoutLogScreen')}
          />
          <FeatureCard
            icon={require('../assets/icons/settings.png')}
            label="Settings"
            onPress={() => navigation.navigate('SettingsScreen')}
          />
        </View>
      </ScrollView>
    </LinearGradient>
  );
};

const FeatureCard = ({ icon, label, onPress }) => (
  <TouchableOpacity style={styles.iconBox} onPress={onPress}>
    <Image source={icon} style={styles.iconImage} />
    <Text style={styles.iconLabel}>{label}</Text>
  </TouchableOpacity>
);

const styles = StyleSheet.create({
  gradient: {
    flex: 1,
  },
  container: {
    paddingTop: 60,
    alignItems: 'center',
    paddingBottom: 80,
  },
  headerIcon: {
    width: 100,
    height: 100,
    marginBottom: 10,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#4a148c',
  },
  subtitle: {
    fontSize: 16,
    color: '#333',
    marginBottom: 30,
  },
  iconRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: '90%',
    marginBottom: 30,
  },
  iconBox: {
    alignItems: 'center',
    width: 140,
    paddingVertical: 20,
    paddingHorizontal: 10,
    backgroundColor: '#ffffffcc',
    borderRadius: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
  },
  iconImage: {
    width: 60,
    height: 60,
  },
  iconLabel: {
    marginTop: 12,
    fontSize: 16,
    fontWeight: '600',
    color: '#4a148c',
    textAlign: 'center',
  },
});

export default HomeScreen;
