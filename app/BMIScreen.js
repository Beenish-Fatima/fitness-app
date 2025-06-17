import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

const BMIScreen = () => {
  const [heightUnit, setHeightUnit] = useState('cm');
  const [heightCm, setHeightCm] = useState('');
  const [heightFt, setHeightFt] = useState('');
  const [heightIn, setHeightIn] = useState('');
  const [weight, setWeight] = useState('');
  const [bmi, setBmi] = useState(null);
  const [category, setCategory] = useState('');

  const calculateBMI = () => {
    let heightInMeters;

    if (heightUnit === 'cm') {
      const h = parseFloat(heightCm);
      if (!h) return alert('Please enter height in cm.');
      heightInMeters = h / 100;
    } else {
      const ft = parseFloat(heightFt);
      const inch = parseFloat(heightIn);
      if (!ft && !inch) return alert('Please enter height in feet and inches.');
      const totalInches = (ft || 0) * 12 + (inch || 0);
      heightInMeters = totalInches * 0.0254;
    }

    const w = parseFloat(weight);
    if (!w) return alert('Please enter weight in kg.');

    const bmiValue = (w / (heightInMeters * heightInMeters)).toFixed(1);
    setBmi(bmiValue);
    setCategory(getBMICategory(bmiValue));
  };

  const getBMICategory = (bmi) => {
    const value = parseFloat(bmi);
    if (value < 18.5) return 'Underweight';
    else if (value < 24.9) return 'Normal weight';
    else if (value < 29.9) return 'Overweight';
    else return 'Obese';
  };

  const getCategoryColor = () => {
    switch (category) {
      case 'Underweight': return '#03A9F4';
      case 'Normal weight': return '#4CAF50';
      case 'Overweight': return '#FFC107';
      case 'Obese': return '#F44336';
      default: return '#ccc';
    }
  };

  return (
    <LinearGradient colors={['#e0c3fc', '#8ec5fc']} style={{ flex: 1 }}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={{ flex: 1 }}
      >
        <ScrollView contentContainerStyle={styles.container}>
          <Text style={styles.title}>BMI Calculator</Text>

          <View style={styles.card}>
            <Text style={styles.unitLabel}>Select Height Unit</Text>
            <View style={styles.unitSelector}>
              <TouchableOpacity
                style={[
                  styles.unitButton,
                  heightUnit === 'cm' && styles.unitButtonActive,
                ]}
                onPress={() => setHeightUnit('cm')}
              >
                <Text style={[
                  styles.unitText,
                  heightUnit !== 'cm' && styles.unitTextInactive
                ]}>
                  CM
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[
                  styles.unitButton,
                  heightUnit === 'ft' && styles.unitButtonActive,
                ]}
                onPress={() => setHeightUnit('ft')}
              >
                <Text style={[
                  styles.unitText,
                  heightUnit !== 'ft' && styles.unitTextInactive
                ]}>
                  FT/IN
                </Text>
              </TouchableOpacity>
            </View>

            {heightUnit === 'cm' ? (
              <TextInput
                placeholder="Enter height (cm)"
                keyboardType="numeric"
                style={styles.input}
                value={heightCm}
                onChangeText={setHeightCm}
              />
            ) : (
              <View style={styles.ftInRow}>
                <TextInput
                  placeholder="Feet"
                  keyboardType="numeric"
                  style={[styles.input, styles.inputHalf]}
                  value={heightFt}
                  onChangeText={setHeightFt}
                />
                <TextInput
                  placeholder="Inches"
                  keyboardType="numeric"
                  style={[styles.input, styles.inputHalf]}
                  value={heightIn}
                  onChangeText={setHeightIn}
                />
              </View>
            )}

            <TextInput
              placeholder="Enter weight (kg)"
              keyboardType="numeric"
              style={styles.input}
              value={weight}
              onChangeText={setWeight}
            />

            <TouchableOpacity style={styles.button} onPress={calculateBMI}>
              <Text style={styles.buttonText}>Calculate BMI</Text>
            </TouchableOpacity>
          </View>

          {bmi && (
            <View style={[styles.resultBox, { backgroundColor: getCategoryColor() }]}>
              <Text style={styles.resultText}>Your BMI: {bmi}</Text>
              <Text style={styles.resultCategory}>{category}</Text>
            </View>
          )}
        </ScrollView>
      </KeyboardAvoidingView>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 24,
    alignItems: 'center',
    paddingBottom: 50,
  },
  title: {
    fontSize: 30,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 25,
  },
  card: {
    backgroundColor: '#ffffffee',
    padding: 20,
    borderRadius: 20,
    width: '100%',
    shadowColor: '#000',
    shadowOpacity: 0.15,
    shadowOffset: { width: 0, height: 3 },
    shadowRadius: 10,
    elevation: 5,
    marginBottom: 30,
  },
  unitLabel: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 10,
  },
  unitSelector: {
    flexDirection: 'row',
    marginBottom: 20,
  },
  unitButton: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#6200EE',
    marginRight: 10,
    backgroundColor: '#fff',
  },
  unitButtonActive: {
    backgroundColor: '#6200EE',
  },
  unitText: {
    fontWeight: 'bold',
    textAlign: 'center',
    color: '#fff', // Default (used when active)
  },
  unitTextInactive: {
    color: '#6200EE',
  },
  input: {
    backgroundColor: '#f1f1f1',
    borderRadius: 12,
    padding: 14,
    fontSize: 16,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: '#ccc',
  },
  ftInRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  inputHalf: {
    width: '48%',
  },
  button: {
    backgroundColor: '#6200EE',
    padding: 15,
    borderRadius: 12,
    marginTop: 10,
  },
  buttonText: {
    color: '#fff',
    textAlign: 'center',
    fontSize: 18,
    fontWeight: 'bold',
  },
  resultBox: {
    padding: 25,
    borderRadius: 18,
    alignItems: 'center',
    width: '100%',
  },
  resultText: {
    fontSize: 26,
    color: '#fff',
    fontWeight: 'bold',
  },
  resultCategory: {
    fontSize: 20,
    color: '#fff',
    marginTop: 10,
  },
});

export default BMIScreen;
