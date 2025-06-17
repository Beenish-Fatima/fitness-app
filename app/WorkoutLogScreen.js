import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  Dimensions,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { LinearGradient } from 'expo-linear-gradient';

const workoutParts = [
  { name: 'Chest', screen: 'ChestScreen', icon: require('../assets/icons/chest.png') },
  { name: 'Legs', screen: 'LegsScreen', icon: require('../assets/icons/legs.png') },
  { name: 'Shoulders', screen: 'ShouldersScreen', icon: require('../assets/icons/shoulders.png') },
  { name: 'Cardio', screen: 'CardioScreen', icon: require('../assets/icons/cardio.png') },
];

const screenWidth = Dimensions.get('window').width;

const WorkoutLogScreen = () => {
  const navigation = useNavigation();

  return (
    <LinearGradient
      colors={['#ff9a9e', '#fad0c4', '#fad0c4']}
      style={styles.gradient}
    >
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.heading}>🏋️ Workout Categories</Text>
        <View style={styles.grid}>
          {workoutParts.map((part, index) => (
            <TouchableOpacity
              key={index}
              style={styles.cardShadow}
              activeOpacity={0.85}
              onPress={() => navigation.navigate(part.screen)}
            >
              <LinearGradient
                colors={['#a18cd1', '#fbc2eb']}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={styles.card}
              >
                <Image source={part.icon} style={styles.icon} resizeMode="contain" />
                <Text style={styles.label}>{part.name}</Text>
              </LinearGradient>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
    </LinearGradient>
  );
};

export default WorkoutLogScreen;

const styles = StyleSheet.create({
  gradient: {
    flex: 1,
  },
  container: {
    paddingTop: 60,
    paddingBottom: 40,
    alignItems: 'center',
  },
  heading: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 30,
    textShadowColor: '#00000044',
    textShadowOffset: { width: 1, height: 2 },
    textShadowRadius: 5,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
  },
  cardShadow: {
    margin: 12,
    borderRadius: 20,
    shadowColor: '#000',
    shadowOpacity: 0.25,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 10,
    elevation: 6,
  },
  card: {
    width: screenWidth * 0.4,
    height: 160,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 10,
  },
  icon: {
    width: 60,
    height: 60,
    marginBottom: 10,
  },
  label: {
    fontSize: 18,
    fontWeight: '700',
    color: '#fff',
    textAlign: 'center',
  },
});
